import React, { useEffect, useState } from "react";
import { UserPlus, Loader2 } from "lucide-react";

interface User {
  id: number;
  name: string;
  email: string;
}

import PageTransition from "../../components/shared/PageTransition";

const UserList = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/users")
      .then((res) => res.json() as Promise<User[]>)
      .then((data) => {
        setUsers(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching users:", err);
        setLoading(false);
      });
  }, []);

  return (
    <PageTransition>
      <div className="container-custom">
        <header className="mb-8 flex justify-between items-center">
          <div>
            <h1 className="text-4xl font-bold mb-2">User Management</h1>
            <p className="text-text-dim">
              Manage your application users effortlessly.
            </p>
          </div>
          <button className="btn-primary flex items-center gap-2">
            <UserPlus className="w-5 h-5" />
            Add User
          </button>
        </header>

        <section className="card-custom">
          <h2 className="text-2xl font-semibold mb-6">Database Records</h2>
          {loading ? (
            <div className="flex items-center justify-center py-12 gap-2 text-text-dim">
              <Loader2 className="w-6 h-6 animate-spin text-brand" />
              <span>Retrieving users...</span>
            </div>
          ) : (
            <div className="overflow-hidden">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b border-slate-700/50 text-text-dim text-sm">
                    <th className="pb-3 px-2">ID</th>
                    <th className="pb-3 px-2">NAME</th>
                    <th className="pb-3 px-2">EMAIL</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-700/50">
                  {users.length > 0 ? (
                    users.map((user) => (
                      <tr
                        key={user.id}
                        className="hover:bg-slate-700/20 transition-colors"
                      >
                        <td className="py-4 px-2 font-mono text-brand">
                          #{user.id}
                        </td>
                        <td className="py-4 px-2 font-medium">{user.name}</td>
                        <td className="py-4 px-2 text-text-dim">
                          {user.email}
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td
                        colSpan={3}
                        className="py-12 text-center text-text-dim italic"
                      >
                        No users found. Add some records to get started.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </div>
    </PageTransition>
  );
};

export default UserList;
