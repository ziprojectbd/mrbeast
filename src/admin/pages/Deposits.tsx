import React, { useEffect, useState, useCallback } from 'react';
import { getAdminDeposits } from '../api';

interface Deposit {
  id: string;
  amount: string;
  coin: string;
  network: string;
  txid: string;
  status: string;
  time: string;
}

const Deposits: React.FC = () => {
  const [deposits, setDeposits] = useState<Deposit[]>([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState('all');

  const fetchDeposits = useCallback(async () => {
    setLoading(true);
    try {
      const res = await getAdminDeposits({ status: statusFilter, limit: 100, offset: 0 });
      setDeposits(res.data || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [statusFilter]);

  useEffect(() => { fetchDeposits(); }, [fetchDeposits]);

  return (
    <div>
      <h1 className="text-2xl font-bold text-white mb-6">Deposits</h1>

      <div className="mb-4">
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="px-4 py-2 rounded-xl bg-gray-800 text-white border border-gray-700 outline-none text-sm"
        >
          <option value="all">All Status</option>
          <option value="pending">Pending</option>
          <option value="completed">Completed</option>
          <option value="failed">Failed</option>
        </select>
      </div>

      {loading ? (
        <div className="text-center py-12 text-gray-400">Loading deposits...</div>
      ) : deposits.length === 0 ? (
        <div className="text-center py-12 text-gray-500">No deposits found.</div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left text-gray-300">
            <thead className="bg-gray-800 text-gray-400 uppercase text-xs">
              <tr>
                <th className="px-4 py-3 rounded-l-xl">Amount</th>
                <th className="px-4 py-3">Coin</th>
                <th className="px-4 py-3">Network</th>
                <th className="px-4 py-3">TXID</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3 rounded-r-xl">Time</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-800">
              {deposits.map((d) => (
                <tr key={d.id} className="hover:bg-gray-800/50">
                  <td className="px-4 py-3 font-medium text-white">{d.amount}</td>
                  <td className="px-4 py-3">{d.coin}</td>
                  <td className="px-4 py-3">{d.network}</td>
                  <td className="px-4 py-3 font-mono text-xs max-w-[120px] truncate">{d.txid}</td>
                  <td className="px-4 py-3">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      d.status === 'completed' ? 'bg-green-600/20 text-green-400' :
                      d.status === 'pending' ? 'bg-yellow-600/20 text-yellow-400' :
                      'bg-red-600/20 text-red-400'
                    }`}>
                      {d.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-gray-500 text-xs">{new Date(d.time).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default Deposits;
