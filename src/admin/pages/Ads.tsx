import React, { useEffect, useState } from 'react';
import { getAdsSettings, updateAdsSettings } from '../api';

interface AdsSettings {
  enableGigaPubAds: boolean;
  gigaPubAppId: string;
  defaultAdsReward: number;
  adsWatchLimit: number;
  adsRewardMultiplier: number;
  minWatchTime: number;
  monetagEnabled: boolean;
  monetagZoneId: string;
}

const Ads: React.FC = () => {
  const [settings, setSettings] = useState<AdsSettings | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState('');

  useEffect(() => {
    getAdsSettings()
      .then((res) => {
        const d = res.data;
        setSettings({
          enableGigaPubAds: d.enableGigaPubAds ?? false,
          gigaPubAppId: d.gigaPubAppId || '',
          defaultAdsReward: d.defaultAdsReward ?? 10,
          adsWatchLimit: d.adsWatchLimit ?? 20,
          adsRewardMultiplier: d.adsRewardMultiplier ?? 1,
          minWatchTime: d.minWatchTime ?? 30,
          monetagEnabled: d.monetagEnabled ?? false,
          monetagZoneId: d.monetagZoneId || '',
        });
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const handleSave = async () => {
    if (!settings) return;
    setSaving(true);
    try {
      await updateAdsSettings(settings);
      setSuccess('Ads settings updated successfully!');
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      console.error(err);
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div className="text-center py-12 text-gray-400">Loading ads settings...</div>;
  if (!settings) return <div className="text-center py-12 text-gray-500">No settings found.</div>;

  return (
    <div className="max-w-2xl">
      <h1 className="text-2xl font-bold text-white mb-6">Ads Settings</h1>

      {success && <div className="bg-green-600/20 text-green-400 px-4 py-3 rounded-xl mb-4 text-sm">{success}</div>}

      <div className="bg-gray-800 rounded-2xl p-6 space-y-5">
        {/* Toggle: GigaPub Ads */}
        <div className="flex items-center justify-between">
          <span className="text-white">Enable GigaPub Ads</span>
          <button
            onClick={() => setSettings({ ...settings, enableGigaPubAds: !settings.enableGigaPubAds })}
            className={`w-12 h-6 rounded-full transition-colors ${settings.enableGigaPubAds ? 'bg-purple-600' : 'bg-gray-600'}`}
          >
            <div className={`w-5 h-5 bg-white rounded-full shadow transition-transform ${settings.enableGigaPubAds ? 'translate-x-6' : 'translate-x-0.5'}`} />
          </button>
        </div>

        {/* Toggle: Monetag */}
        <div className="flex items-center justify-between">
          <span className="text-white">Monetag Enabled</span>
          <button
            onClick={() => setSettings({ ...settings, monetagEnabled: !settings.monetagEnabled })}
            className={`w-12 h-6 rounded-full transition-colors ${settings.monetagEnabled ? 'bg-purple-600' : 'bg-gray-600'}`}
          >
            <div className={`w-5 h-5 bg-white rounded-full shadow transition-transform ${settings.monetagEnabled ? 'translate-x-6' : 'translate-x-0.5'}`} />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm text-gray-400 mb-1">GigaPub App ID</label>
            <input
              type="text" value={settings.gigaPubAppId}
              onChange={(e) => setSettings({ ...settings, gigaPubAppId: e.target.value })}
              className="w-full px-4 py-2 rounded-xl bg-gray-700 text-white border border-gray-600 outline-none"
            />
          </div>
          <div>
            <label className="block text-sm text-gray-400 mb-1">Monetag Zone ID</label>
            <input
              type="text" value={settings.monetagZoneId}
              onChange={(e) => setSettings({ ...settings, monetagZoneId: e.target.value })}
              className="w-full px-4 py-2 rounded-xl bg-gray-700 text-white border border-gray-600 outline-none"
            />
          </div>
          <div>
            <label className="block text-sm text-gray-400 mb-1">Default Reward (XP)</label>
            <input
              type="number" value={settings.defaultAdsReward}
              onChange={(e) => setSettings({ ...settings, defaultAdsReward: Number(e.target.value) })}
              className="w-full px-4 py-2 rounded-xl bg-gray-700 text-white border border-gray-600 outline-none"
            />
          </div>
          <div>
            <label className="block text-sm text-gray-400 mb-1">Daily Watch Limit</label>
            <input
              type="number" value={settings.adsWatchLimit}
              onChange={(e) => setSettings({ ...settings, adsWatchLimit: Number(e.target.value) })}
              className="w-full px-4 py-2 rounded-xl bg-gray-700 text-white border border-gray-600 outline-none"
            />
          </div>
          <div>
            <label className="block text-sm text-gray-400 mb-1">Reward Multiplier</label>
            <input
              type="number" step="0.1" value={settings.adsRewardMultiplier}
              onChange={(e) => setSettings({ ...settings, adsRewardMultiplier: Number(e.target.value) })}
              className="w-full px-4 py-2 rounded-xl bg-gray-700 text-white border border-gray-600 outline-none"
            />
          </div>
          <div>
            <label className="block text-sm text-gray-400 mb-1">Min Watch Time (s)</label>
            <input
              type="number" value={settings.minWatchTime}
              onChange={(e) => setSettings({ ...settings, minWatchTime: Number(e.target.value) })}
              className="w-full px-4 py-2 rounded-xl bg-gray-700 text-white border border-gray-600 outline-none"
            />
          </div>
        </div>

        <button
          onClick={handleSave}
          disabled={saving}
          className="px-6 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-medium disabled:opacity-50"
        >
          {saving ? 'Saving...' : 'Save Settings'}
        </button>
      </div>
    </div>
  );
};

export default Ads;
