"use client";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { db } from "@/lib/firebase";
import { doc, getDoc, setDoc, updateDoc } from "firebase/firestore";

export default function ProfilePage() {
  const { user, loading } = useAuth();
  const router = useRouter();
  const [profile, setProfile] = useState<any>(null);
  const [bio, setBio] = useState("");
  const [editing, setEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [photoFile, setPhotoFile] = useState<File | null>(null);
  const [photoURL, setPhotoURL] = useState<string>("");

  // Fetch or create Firestore profile
  useEffect(() => {
    if (!loading && user) {
      const fetchProfile = async () => {
        try {
          const ref = doc(db, "users", user.uid);
          const snap = await getDoc(ref);
          // Prefer Google profile picture if available
          const googlePhotoURL = user.photoURL || (user.providerData && user.providerData[0]?.photoURL) || "";
          if (!snap.exists()) {
            // Create profile
            const newProfile = {
              displayName: user.displayName || "",
              email: user.email || "",
              photoURL: googlePhotoURL,
              bio: "",
              createdAt: Date.now(),
              username: user.email ? user.email.split("@")[0] : "",
              role: "user",
              isPremium: false,
              productCount: 0,
              emailVerified: user.emailVerified || false,
            };
            await setDoc(ref, newProfile);
            setProfile(newProfile);
            setBio("");
            setPhotoURL(googlePhotoURL);
            console.log("Created new profile for user", user.uid);
          } else {
            const data = snap.data();
            // If no photoURL in Firestore, fallback to Google photoURL
            const effectivePhotoURL = data.photoURL || googlePhotoURL;
            setProfile(data);
            setBio(data.bio || "");
            setPhotoURL(effectivePhotoURL);
            console.log("Loaded profile for user", user.uid, data);
          }
        } catch (err) {
          console.error("Error fetching/creating profile:", err);
        }
      };
      fetchProfile();
    } else if (!loading && !user) {
      router.push("/login");
    }
  }, [user, loading, router]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-black">
        <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-white border-opacity-30 border-t-white"></div>
        <span className="ml-4 text-white text-lg">Loading profile...</span>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-black">
        <div className="text-white text-lg">You must be logged in to view your profile.</div>
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-black">
        <div className="text-white text-lg">Could not load your profile. Please try again later.</div>
      </div>
    );
  }

  const handleSave = async () => {
    setSaving(true);
    let newPhotoURL = photoURL;
    if (photoFile) {
      const { getStorage, ref, uploadBytes, getDownloadURL } = await import("firebase/storage");
      const storage = getStorage();
      const fileRef = ref(storage, `user-avatars/${user.uid}-${Date.now()}`);
      await uploadBytes(fileRef, photoFile);
      newPhotoURL = await getDownloadURL(fileRef);
    }
    await updateDoc(doc(db, "users", user.uid), {
      bio,
      photoURL: newPhotoURL,
    });
    setPhotoURL(newPhotoURL);
    setEditing(false);
    setSaving(false);
    setProfile({ ...profile, bio, photoURL: newPhotoURL });
  };

  return (
    <div className="min-h-screen bg-black pt-24 px-4">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold mb-8 text-white">Profile</h1>
        <div className="bg-zinc-900/50 p-8 rounded-2xl border border-white/5 flex items-center gap-8 backdrop-blur-sm">
          {photoURL ? (
            <img 
              src={photoURL} 
              alt={profile.displayName || profile.username || profile.email || "User"} 
              className="w-24 h-24 rounded-full border-2 border-white/10 object-cover"
              onError={e => {
                // fallback to generic icon if image fails to load
                (e.target as HTMLImageElement).src = "/default-avatar.png";
              }}
            />
          ) : (
            <img
              src="/default-avatar.png"
              alt="Generic profile"
              className="w-24 h-24 rounded-full border-2 border-white/10 object-cover"
            />
          )}
          <div className="flex-1">
            <h2 className="text-2xl font-bold text-white mb-1">{profile.displayName}</h2>
            <p className="text-zinc-400 mb-2">{profile.email}</p>
            <div className="inline-flex items-center px-3 py-1 rounded-full bg-white/5 border border-white/5 text-xs text-zinc-500 font-mono mb-4">
              ID: {user.uid}
            </div>
            {editing ? (
              <>
                <textarea
                  className="w-full bg-black/50 border border-white/10 rounded-xl p-3 text-white mb-2"
                  rows={3}
                  value={bio}
                  onChange={e => setBio(e.target.value)}
                  placeholder="Tell us about yourself..."
                />
                <label className="block mb-2">
                  <span className="inline-block mb-1 text-zinc-400">Profile Picture</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={e => setPhotoFile(e.target.files?.[0] || null)}
                    className="block w-full text-sm text-zinc-300 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-zinc-800 file:text-white hover:file:bg-zinc-700"
                  />
                  {photoFile && (
                    <span className="text-zinc-400 text-xs mt-1 block">Selected: {photoFile.name}</span>
                  )}
                </label>
                <div className="flex gap-2">
                  <button
                    onClick={handleSave}
                    disabled={saving}
                    className="bg-white text-black px-4 py-2 rounded-full font-bold hover:bg-zinc-200 transition-all disabled:opacity-50"
                  >
                    {saving ? "Saving..." : "Save"}
                  </button>
                  <button
                    onClick={() => setEditing(false)}
                    className="bg-zinc-800 text-white px-4 py-2 rounded-full border border-white/10 font-bold hover:bg-zinc-700 transition-all"
                  >
                    Cancel
                  </button>
                </div>
              </>
            ) : (
              <>
                <p className="text-zinc-400 mb-4 whitespace-pre-line min-h-[2.5em]">{profile.bio || <span className="italic text-zinc-600">No bio yet.</span>}</p>
                <button
                  onClick={() => setEditing(true)}
                  className="bg-white text-black px-4 py-2 rounded-full font-bold hover:bg-zinc-200 transition-all"
                >
                  Edit Profile
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
