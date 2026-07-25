import React, { useEffect, useState } from 'react';
import { getSpinConfig, updateSpinConfig } from '../api';

interface Segment {
  id: string;
  label: string;
  value: number;
  probability: number;
  color: string;
}

const SpinWheel: React.FC = () => {
  const [config, setConfig] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState('');

  useEffect(() => {
    getSpinConfig()
      .then((res) => setConfig(res.data.config))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const handleSave = async () => {
    if (!config) return;
    setSaving(true);
    try {
      await updateSpinConfig(config);
      setSuccess('Spin wheel configuration updated!');
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      console.error(err);
    } finally {
      setSaving(false);
    }
  };

  const updateSegment = (index: number, field: keyof Segment, value: any) => {
    const segments = [...config.segments];
    segments[index] = { ...segments[index], [field]: value };
    setConfig({ ...config, segments });
  };

  if (loading) return <div className="text-center py-12 text-gray-400">Loading spin wheel config...</div>;
  if (!config) return <div className="text-center py-12 text-gray-500">No configuration found.</div>;

  return (
    <div>
      <h1 className="text-2xl font-bold text-white mb-6">Spin Wheel Configuration</h1>

      {success && <div className="bg-green-600/20 text-green-400 px-4 py-3 rounded-xl mb-4 text-sm">{success}</div>}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Settings */}
        <div className="bg-gray-800 rounded-2xl p-6 space-y-4">
          <h2 className="text-lg font-semibold text-white">Settings</h2>

          <div className="flex items-center justify-between">
            <span className="text-white">Enabled</span>
            <button
              onClick={() => setConfig({ ...config, enabled: !config.enabled })}
              className={`w-12 h-6 rounded-full transition-colors ${config.enabled ? 'bg-purple-600' : 'bg-gray-600'}`}
            >
              <div className={`w-5 h-5 bg-white rounded-full shadow transition-transform ${config.enabled ? 'translate-x-6' : 'translate-x-0.5'}`} />
            </button>
          </div>

          {[
            { key: 'maxSpinsPerDay', label: 'Max Spins/Day' },
            { key: 'maxFreeSpins', label: 'Max Free Spins' },
            { key: 'maxExtraSpins', label: 'Max Extra Spins' },
            { key: 'spinCooldownMinutes', label: 'Cooldown (min)' },
            { key: 'ticketPrice', label: 'Ticket Price (XP)' },
            { key: 'minBalanceRequired', label: 'Min Balance Required' },
          ].map((item) => (
            <div key={item.key}>
              <label className="block text-sm text-gray-400 mb-1">{item.label}</label>
              <input
                type="number"
                value={(config as any)[item.key]}
                onChange={(e) => setConfig({ ...config, [item.key]: Number(e.target.value) })}
                className="w-full px-4 py-2 rounded-xl bg-gray-700 text-white border border-gray-600 outline-none"
              />
            </div>
          ))}
        </div>

        {/* Segments */}
        <div className="bg-gray-800 rounded-2xl p-6 space-y-4">
          <h2 className="text-lg font-semibold text-white">Segments</h2>
          {config.segments?.map((seg: Segment, i: number) => (
            <div key={seg.id} className="grid grid-cols-4 gap-2 items-center">
              <input
                type="text" value={seg.label}
                onChange={(e) => updateSegment(i, 'label', e.target.value)}
                className="px-2 py-1.5 rounded-lg bg-gray-700 text-white border border-gray-600 outline-none text-sm"
              />
              <input
                type="number" value={seg.value}
                onChange={(e) => updateSegment(i, 'value', Number(e.target.value))}
                className="px-2 py-1.5 rounded-lg bg-gray-700 text-white border border-gray-600 outline-none text-sm"
              />
              <input
                type="number" value={seg.probability}
                onChange={(e) => updateSegment(i, 'probability', Number(e.target.value))}
                className="px-2 py-1.5 rounded-lg bg-gray-700 text-white border border-gray-600 outline-none text-sm"
              />
              <input
                type="color" value={seg.color}
                onChange={(e) => updateSegment(i, 'color', e.target.value)}
                className="w-full h-8 rounded-lg bg-gray-700 border border-gray-600 cursor-pointer"
              />
            </div>
          ))}
          <button
            onClick={handleSave}
            disabled={saving}
            className="w-full px-4 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-medium disabled:opacity-50"
          >
            {saving ? 'Saving...' : 'Save Configuration'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default SpinWheel;
