import React, { useEffect, useState, useCallback } from 'react';
import { getAdminUsers, updateUserStatus } from '../api';

interface User {
  _id: string;
  userId: number;
  username: string;
  status: string;
  totalEarned: number;
  withdrawnAmount: number;
  referralCount: number;
  createdAt: string;
  balanceTK: number;
}

const Users: React.FC = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const limit = 20;

  const fetchUsers = useCallback(async () => {
    setLoading(true);
    try {
      const res = await getAdminUsers({ page, limit, search: search || undefined, status: statusFilter || undefined });
      setUsers(res.data || []);
      setTotalPages(res.pagination?.pages || 1);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [page, search, statusFilter]);

  useEffect(() => { fetchUsers(); }, [fetchUsers]);

  const handleStatusToggle = async (userId: string, currentStatus: string) => {
    const newStatus = currentStatus === 'active' ? 'suspend' : 'active';
    try {
      await updateUserStatus(userId, newStatus);
      fetchUsers();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div>
      <h1 className="text-2xl font-bold text-white mb-6">Users</h1>

      <div className="flex flex-wrap gap-3 mb-4">
        <input
          type="text"
          placeholder="Search by username, userId, or referral..."
          value={search}
          onChange={(e) => { setSearch(e.target.value); setPage(1); }}
          className="flex-1 min-w-[200px] px-4 py-2 rounded-xl bg-gray-800 text-white border border-gray-700 focus:border-purple-500 outline-none text-sm"
        />
        <select
          value={statusFilter}
          onChange={(e) => { setStatusFilter(e.target.value); setPage(1); }}
          className="px-4 py-2 rounded-xl bg-gray-800 text-white border border-gray-700 outline-none text-sm"
        >
          <option value="">All Status</option>
          <option value="active">Active</option>
          <option value="suspend">Suspended</option>
        </select>
      </div>

      {loading ? (
        <div className="text-center py-12 text-gray-400">Loading users...</div>
      ) : users.length === 0 ? (
        <div className="text-center py-12 text-gray-500">No users found.</div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left text-gray-300">
            <thead className="bg-gray-800 text-gray-400 uppercase text-xs">
              <tr>
                <th className="px-4 py-3 rounded-l-xl">ID</th>
                <th className="px-4 py-3">Username</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Earned</th>
                <th className="px-4 py-3">Withdrawn</th>
                <th className="px-4 py-3">Balance</th>
                <th className="px-4 py-3">Referrals</th>
                <th className="px-4 py-3 rounded-r-xl">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-800">
              {users.map((user) => (
                <tr key={user._id} className="hover:bg-gray-800/50">
                  <td className="px-4 py-3 font-mono text-xs">{user.userId}</td>
                  <td className="px-4 py-3 font-medium text-white">{user.username || 'N/A'}</td>
                  <td className="px-4 py-3">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      user.status === 'active' ? 'bg-green-600/20 text-green-400' : 'bg-red-600/20 text-red-400'
                    }`}>
                      {user.status}
                    </span>
                  </td>
                  <td className="px-4 py-3">{user.totalEarned?.toFixed(2) || '0.00'}</td>
                  <td className="px-4 py-3">{user.withdrawnAmount?.toFixed(2) || '0.00'}</td>
                  <td className="px-4 py-3">{user.balanceTK?.toFixed(2) || '0.00'} TK</td>
                  <td className="px-4 py-3">{user.referralCount || 0}</td>
                  <td className="px-4 py-3">
                    <button
                      onClick={() => handleStatusToggle(user._id, user.status)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-medium transition ${
                        user.status === 'active'
                          ? 'bg-red-600/20 text-red-400 hover:bg-red-600/30'
                          : 'bg-green-600/20 text-green-400 hover:bg-green-600/30'
                      }`}
                    >
                      {user.status === 'active' ? 'Suspend' : 'Activate'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-2 mt-6">
          <button
            disabled={page <= 1}
            onClick={() => setPage((p) => p - 1)}
            className="px-4 py-2 rounded-xl bg-gray-800 text-white disabled:opacity-30 hover:bg-gray-700 text-sm"
          >
            Previous
          </button>
          <span className="text-gray-400 text-sm">Page {page} of {totalPages}</span>
          <button
            disabled={page >= totalPages}
            onClick={() => setPage((p) => p + 1)}
            className="px-4 py-2 rounded-xl bg-gray-800 text-white disabled:opacity-30 hover:bg-gray-700 text-sm"
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
};

export default Users;
