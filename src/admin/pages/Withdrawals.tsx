import React, { useEffect, useState, useCallback } from 'react';
import { getAdminWithdrawals, processWithdrawal, getWithdrawalStats } from '../api';

interface Withdrawal {
  withdrawalId: string;
  userId: number;
  username: string;
  amount: number;
  currency: string;
  network: string;
  address: string;
  status: string;
  requestedAt: string;
  fee: number;
}

const Withdrawals: React.FC = () => {
  const [withdrawals, setWithdrawals] = useState<Withdrawal[]>([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState('all');
  const [actionLoading, setActionLoading] = useState<string | null>(null);

  const fetchWithdrawals = useCallback(async () => {
    setLoading(true);
    try {
      const res = await getAdminWithdrawals({ status: statusFilter, limit: 100, offset: 0 });
      setWithdrawals(res.data?.withdrawals || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [statusFilter]);

  useEffect(() => { fetchWithdrawals(); }, [fetchWithdrawals]);

  const handleAction = async (withdrawalId: string, action: 'approve' | 'reject') => {
    if (action === 'reject' && !window.confirm('Reject this withdrawal?')) return;
    if (action === 'approve' && !window.confirm('Approve this withdrawal?')) return;
    setActionLoading(withdrawalId);
    try {
      await processWithdrawal({ withdrawalId, action });
      fetchWithdrawals();
    } catch (err) {
      console.error(err);
    } finally {
      setActionLoading(null);
    }
  };

  const getStatusBadge = (status: string) => {
    const styles: Record<string, string> = {
      pending: 'bg-yellow-600/20 text-yellow-400',
      approved: 'bg-green-600/20 text-green-400',
      completed: 'bg-blue-600/20 text-blue-400',
      rejected: 'bg-red-600/20 text-red-400',
      failed: 'bg-red-600/20 text-red-400',
      cancelled: 'bg-gray-600/20 text-gray-400',
    };
    return `px-2 py-1 rounded-full text-xs font-medium ${styles[status] || 'bg-gray-600/20 text-gray-400'}`;
  };

  return (
    <div>
      <h1 className="text-2xl font-bold text-white mb-6">Withdrawals</h1>

      <div className="mb-4">
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="px-4 py-2 rounded-xl bg-gray-800 text-white border border-gray-700 outline-none text-sm"
        >
          <option value="all">All Status</option>
          <option value="pending">Pending</option>
          <option value="approved">Approved</option>
          <option value="rejected">Rejected</option>
          <option value="completed">Completed</option>
          <option value="failed">Failed</option>
        </select>
      </div>

      {loading ? (
        <div className="text-center py-12 text-gray-400">Loading withdrawals...</div>
      ) : withdrawals.length === 0 ? (
        <div className="text-center py-12 text-gray-500">No withdrawals found.</div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left text-gray-300">
            <thead className="bg-gray-800 text-gray-400 uppercase text-xs">
              <tr>
                <th className="px-4 py-3 rounded-l-xl">ID</th>
                <th className="px-4 py-3">User</th>
                <th className="px-4 py-3">Amount</th>
                <th className="px-4 py-3">Currency</th>
                <th className="px-4 py-3">Address</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Date</th>
                <th className="px-4 py-3 rounded-r-xl">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-800">
              {withdrawals.map((w) => (
                <tr key={w.withdrawalId} className="hover:bg-gray-800/50">
                  <td className="px-4 py-3 font-mono text-xs">{w.withdrawalId?.slice(-8)}</td>
                  <td className="px-4 py-3 font-medium text-white">{w.username || `User #${w.userId}`}</td>
                  <td className="px-4 py-3">{w.amount}</td>
                  <td className="px-4 py-3">{w.currency || 'TK'}</td>
                  <td className="px-4 py-3 font-mono text-xs max-w-[120px] truncate">{w.address}</td>
                  <td className="px-4 py-3"><span className={getStatusBadge(w.status)}>{w.status}</span></td>
                  <td className="px-4 py-3 text-gray-500 text-xs">{new Date(w.requestedAt).toLocaleDateString()}</td>
                  <td className="px-4 py-3">
                    {w.status === 'pending' && (
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleAction(w.withdrawalId, 'approve')}
                          disabled={actionLoading === w.withdrawalId}
                          className="px-3 py-1.5 rounded-xl bg-green-600/20 text-green-400 text-xs hover:bg-green-600/30 disabled:opacity-50"
                        >
                          Approve
                        </button>
                        <button
                          onClick={() => handleAction(w.withdrawalId, 'reject')}
                          disabled={actionLoading === w.withdrawalId}
                          className="px-3 py-1.5 rounded-xl bg-red-600/20 text-red-400 text-xs hover:bg-red-600/30 disabled:opacity-50"
                        >
                          Reject
                        </button>
                      </div>
                    )}
                    {w.status !== 'pending' && (
                      <span className="text-gray-600 text-xs">Processed</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default Withdrawals;
