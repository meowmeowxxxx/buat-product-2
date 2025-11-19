"use client";
import { useEffect, useState } from "react";
import { db } from "@/lib/firebase";
import { collection, getDocs } from "firebase/firestore";

export default function AdminUsersPage() {
	const [users, setUsers] = useState<any[]>([]);
	const [loading, setLoading] = useState(true);

	useEffect(() => {
		const fetchUsers = async () => {
			try {
				const querySnapshot = await getDocs(collection(db, "users"));
				const usersData = querySnapshot.docs.map(doc => ({
					id: doc.id,
					...doc.data()
				}));
				setUsers(usersData);
			} catch (error) {
				console.error("Error fetching users:", error);
			} finally {
				setLoading(false);
			}
		};
		fetchUsers();
	}, []);

	if (loading) return (
		<div className="min-h-screen flex items-center justify-center bg-black">
			<div className="animate-pulse text-zinc-500">Loading users...</div>
		</div>
	);

	return (
		<div className="min-h-screen bg-black pt-24 px-4">
			<div className="max-w-7xl mx-auto">
				<h1 className="text-3xl font-bold mb-8 text-white">All Users</h1>
				<div className="bg-zinc-900/50 rounded-2xl border border-white/5 overflow-hidden backdrop-blur-sm">
					<div className="overflow-x-auto">
						<table className="w-full text-left border-collapse">
							<thead>
								<tr className="border-b border-white/5 text-zinc-400 text-sm uppercase tracking-wider">
									<th className="p-6 font-medium">Display Name</th>
									<th className="p-6 font-medium">Email</th>
									<th className="p-6 font-medium">Role</th>
									<th className="p-6 font-medium">Premium</th>
									<th className="p-6 font-medium">Products</th>
									<th className="p-6 font-medium">Email Verified</th>
									<th className="p-6 font-medium">User ID</th>
								</tr>
							</thead>
							<tbody className="divide-y divide-white/5">
								{users.map((user) => (
									<tr key={user.id} className="text-white hover:bg-white/5 transition-colors">
										<td className="p-6 font-medium">{user.displayName || user.username || "-"}</td>
										<td className="p-6">{user.email}</td>
										<td className="p-6 capitalize">{user.role || "user"}</td>
										<td className="p-6">{user.isPremium ? "Yes" : "No"}</td>
										<td className="p-6">{user.productCount ?? 0}</td>
										<td className="p-6">{user.emailVerified ? "Yes" : "No"}</td>
										<td className="p-6 text-xs text-zinc-400 font-mono">{user.id}</td>
									</tr>
								))}
							</tbody>
						</table>
					</div>
				</div>
			</div>
		</div>
	);
}
