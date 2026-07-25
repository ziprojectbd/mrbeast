import React, { useEffect, useState, useCallback } from 'react';
import { getAdminTasks, createAdminTask, updateAdminTask, deleteAdminTask } from '../api';

interface Task {
  _id: string;
  platform: string;
  title: string;
  description: string;
  reward: string;
  link: string;
  createdAt: string;
}

const PLATFORMS = ['youtube', 'telegram', 'twitter', 'instagram'];

const Tasks: React.FC = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [platform, setPlatform] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<Task | null>(null);
  const [form, setForm] = useState({ platform: 'telegram', title: '', description: '', reward: '', link: '' });
  const [saving, setSaving] = useState(false);

  const fetchTasks = useCallback(async () => {
    setLoading(true);
    try {
      const res = await getAdminTasks({ search: search || undefined, platform: platform || undefined, limit: 100, offset: 0 });
      setTasks(res.data || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [search, platform]);

  useEffect(() => { fetchTasks(); }, [fetchTasks]);

  const handleSave = async () => {
    setSaving(true);
    try {
      if (editing) {
        await updateAdminTask(editing._id, form);
      } else {
        await createAdminTask(form);
      }
      setShowForm(false);
      setEditing(null);
      setForm({ platform: 'telegram', title: '', description: '', reward: '', link: '' });
      fetchTasks();
    } catch (err) {
      console.error(err);
    } finally {
      setSaving(false);
    }
  };

  const handleEdit = (task: Task) => {
    setEditing(task);
    setForm({ platform: task.platform, title: task.title, description: task.description, reward: task.reward, link: task.link });
    setShowForm(true);
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Delete this task?')) return;
    try {
      await deleteAdminTask(id);
      fetchTasks();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-white">Tasks</h1>
        <button
          onClick={() => { setEditing(null); setForm({ platform: 'telegram', title: '', description: '', reward: '', link: '' }); setShowForm(!showForm); }}
          className="px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-700 text-white text-sm font-medium"
        >
          {showForm ? 'Cancel' : '+ Add Task'}
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-3 mb-4">
        <input
          type="text"
          placeholder="Search tasks..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="flex-1 min-w-[200px] px-4 py-2 rounded-xl bg-gray-800 text-white border border-gray-700 focus:border-purple-500 outline-none text-sm"
        />
        <select
          value={platform}
          onChange={(e) => setPlatform(e.target.value)}
          className="px-4 py-2 rounded-xl bg-gray-800 text-white border border-gray-700 outline-none text-sm"
        >
          <option value="">All Platforms</option>
          {PLATFORMS.map((p) => <option key={p} value={p}>{p.charAt(0).toUpperCase() + p.slice(1)}</option>)}
        </select>
      </div>

      {/* Form */}
      {showForm && (
        <div className="bg-gray-800 rounded-2xl p-6 mb-6 space-y-4">
          <h3 className="text-lg font-semibold text-white">{editing ? 'Edit Task' : 'New Task'}</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <select
              value={form.platform}
              onChange={(e) => setForm({ ...form, platform: e.target.value })}
              className="px-4 py-2 rounded-xl bg-gray-700 text-white border border-gray-600 outline-none"
            >
              {PLATFORMS.map((p) => <option key={p} value={p}>{p.charAt(0).toUpperCase() + p.slice(1)}</option>)}
            </select>
            <input
              type="text"
              placeholder="Title"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              className="px-4 py-2 rounded-xl bg-gray-700 text-white border border-gray-600 outline-none"
              required
            />
            <input
              type="text"
              placeholder="Description"
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              className="sm:col-span-2 px-4 py-2 rounded-xl bg-gray-700 text-white border border-gray-600 outline-none"
              required
            />
            <input
              type="text"
              placeholder="Reward (e.g. 50 XP)"
              value={form.reward}
              onChange={(e) => setForm({ ...form, reward: e.target.value })}
              className="px-4 py-2 rounded-xl bg-gray-700 text-white border border-gray-600 outline-none"
              required
            />
            <input
              type="url"
              placeholder="Link"
              value={form.link}
              onChange={(e) => setForm({ ...form, link: e.target.value })}
              className="px-4 py-2 rounded-xl bg-gray-700 text-white border border-gray-600 outline-none"
              required
            />
          </div>
          <button
            onClick={handleSave}
            disabled={saving || !form.title || !form.description || !form.reward || !form.link}
            className="px-6 py-2 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-medium disabled:opacity-50"
          >
            {saving ? 'Saving...' : editing ? 'Update Task' : 'Create Task'}
          </button>
        </div>
      )}

      {/* Table */}
      {loading ? (
        <div className="text-center py-12 text-gray-400">Loading tasks...</div>
      ) : tasks.length === 0 ? (
        <div className="text-center py-12 text-gray-500">No tasks found.</div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left text-gray-300">
            <thead className="bg-gray-800 text-gray-400 uppercase text-xs">
              <tr>
                <th className="px-4 py-3 rounded-l-xl">Platform</th>
                <th className="px-4 py-3">Title</th>
                <th className="px-4 py-3">Reward</th>
                <th className="px-4 py-3">Created</th>
                <th className="px-4 py-3 rounded-r-xl">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-800">
              {tasks.map((task) => (
                <tr key={task._id} className="hover:bg-gray-800/50">
                  <td className="px-4 py-3">
                    <span className="px-2 py-1 rounded-full text-xs bg-gray-700 text-gray-300 capitalize">{task.platform}</span>
                  </td>
                  <td className="px-4 py-3 font-medium text-white max-w-[200px] truncate">{task.title}</td>
                  <td className="px-4 py-3 text-purple-400">{task.reward}</td>
                  <td className="px-4 py-3 text-gray-500 text-xs">{new Date(task.createdAt).toLocaleDateString()}</td>
                  <td className="px-4 py-3">
                    <div className="flex gap-2">
                      <button onClick={() => handleEdit(task)} className="px-3 py-1.5 rounded-xl bg-blue-600/20 text-blue-400 text-xs hover:bg-blue-600/30">Edit</button>
                      <button onClick={() => handleDelete(task._id)} className="px-3 py-1.5 rounded-xl bg-red-600/20 text-red-400 text-xs hover:bg-red-600/30">Delete</button>
                    </div>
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

export default Tasks;
