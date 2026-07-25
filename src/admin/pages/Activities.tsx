import React, { useEffect, useState, useCallback } from 'react';
import { getAdminActivities } from '../api';

interface Activity {
  _id: string;
  userId: number;
  activityType: string;
  description: string;
  amount: number;
  status: string;
  createdAt: string;
}

const ACTIVITY_TYPES = ['all', 'ad_watch', 'spin_win', 'task_completed', 'referral_bonus', 'withdrawal', 'deposit'];

const Activities: React.FC = () => {
  const [activities, setActivities] = useState<Activity[]>([]);
  const [loading, setLoading] = useState(true);
  const [typeFilter, setTypeFilter] = useState('all');

  const fetchActivities = useCallback(async () => {
    setLoading(true);
    try {
      const res = await getAdminActivities({ activityType: typeFilter, limit: 100, offset: 0 });
      setActivities(res.data || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [typeFilter]);

  useEffect(() => { fetchActivities(); }, [fetchActivities]);

  return (
    <div>
      <h1 className="text-2xl font-bold text-white mb-6">Activities</h1>

      <div className="mb-4">
        <select
          value={typeFilter}
          onChange={(e) => setTypeFilter(e.target.value)}
          className="px-4 py-2 rounded-xl bg-gray-800 text-white border border-gray-700 outline-none text-sm"
        >
          {ACTIVITY_TYPES.map((t) => (
            <option key={t} value={t}>{t === 'all' ? 'All Types' : t.replace(/_/g, ' ')}</option>
          ))}
        </select>
      </div>

      {loading ? (
        <div className="text-center py-12 text-gray-400">Loading activities...</div>
      ) : activities.length === 0 ? (
        <div className="text-center py-12 text-gray-500">No activities found.</div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left text-gray-300">
            <thead className="bg-gray-800 text-gray-400 uppercase text-xs">
              <tr>
                <th className="px-4 py-3 rounded-l-xl">User ID</th>
                <th className="px-4 py-3">Type</th>
                <th className="px-4 py-3">Description</th>
                <th className="px-4 py-3">Amount</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3 rounded-r-xl">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-800">
              {activities.map((a) => (
                <tr key={a._id} className="hover:bg-gray-800/50">
                  <td className="px-4 py-3 font-mono text-xs">{a.userId}</td>
                  <td className="px-4 py-3">
                    <span className="px-2 py-1 rounded-full text-xs bg-gray-700 text-gray-300">
                      {a.activityType?.replace(/_/g, ' ')}
                    </span>
                  </td>
                  <td className="px-4 py-3 max-w-[200px] truncate">{a.description || '-'}</td>
                  <td className="px-4 py-3">{a.amount || 0}</td>
                  <td className="px-4 py-3">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      a.status === 'completed' ? 'bg-green-600/20 text-green-400' :
                      a.status === 'pending' ? 'bg-yellow-600/20 text-yellow-400' :
                      a.status === 'failed' ? 'bg-red-600/20 text-red-400' :
                      'bg-gray-600/20 text-gray-400'
                    }`}>{a.status}</span>
                  </td>
                  <td className="px-4 py-3 text-gray-500 text-xs">{new Date(a.createdAt).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default Activities;
