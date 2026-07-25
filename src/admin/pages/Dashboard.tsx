import React, { useEffect, useState } from 'react';
import { getAdminStats } from '../api';

interface Stats {
  totalUsers: number;
  totalWatchedAds: number;
  pending: number;
  suspend: number;
  activeToday: number;
  ads24h: number;
}

const Dashboard: React.FC = () => {
  const [stats, setStats] = useState<Stats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getAdminStats()
      .then((res) => setStats(res.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="text-center py-12 text-gray-400">Loading dashboard...</div>;

  const cards = [
    { label: 'Total Users', value: stats?.totalUsers ?? 0, color: 'from-purple-600 to-purple-800' },
    { label: 'Active Today', value: stats?.activeToday ?? 0, color: 'from-green-600 to-green-800' },
    { label: 'Suspended', value: stats?.suspend ?? 0, color: 'from-red-600 to-red-800' },
    { label: 'Pending Withdrawals', value: stats?.pending ?? 0, color: 'from-yellow-600 to-yellow-800' },
    { label: 'Total Ads Watched', value: stats?.totalWatchedAds ?? 0, color: 'from-blue-600 to-blue-800' },
    { label: 'Ads (24h)', value: stats?.ads24h ?? 0, color: 'from-indigo-600 to-indigo-800' },
  ];

  return (
    <div>
      <h1 className="text-2xl font-bold text-white mb-6">Dashboard</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {cards.map((card) => (
          <div key={card.label} className={`bg-gradient-to-br ${card.color} rounded-2xl p-6 shadow-lg`}>
            <p className="text-sm text-white/70">{card.label}</p>
            <p className="text-3xl font-bold text-white mt-2">{card.value.toLocaleString()}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Dashboard;
