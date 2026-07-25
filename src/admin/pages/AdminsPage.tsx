import React, { useEffect, useState, useCallback } from 'react';
import { getAdmins, createAdmin, updateAdmin, deleteAdmin, toggleAdminStatus } from '../api';

interface AdminUser {
  _id: string;
  username: string;
  email: string;
  role: string;
  status: string;
  lastLogin: string;
  createdAt: string;
}

const Admins: React.FC = () => {
  const [admins, setAdmins] = useState<AdminUser[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<AdminUser | null>(null);
  const [form, setForm] = useState({ username: '', email: '', password: '', role: 'admin', status: 'active' });
  const [saving, setSaving] = useState(false);

  const fetchAdmins = useCallback(async () => {
    setLoading(true);
    try {
      const res = await getAdmins({ limit: 100, offset: 0 });
      setAdmins(res.data || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchAdmins(); }, [fetchAdmins]);

  const handleSave = async () => {
    setSaving(true);
    try {
      if (editing) {
        const { password, ...rest } = form;
        await updateAdmin(editing._id, password ? form : rest);
      } else {
        await createAdmin(form);
      }
      setShowForm(false);
      setEditing(null);
      setForm({ username: '', email: '', password: '', role: 'admin', status: 'active' });
      fetchAdmins();
    } catch (err) {
      console.error(err);
    } finally {
      setSaving(false);
    }
  };

  const handleEdit = (admin: AdminUser) => {
    setEditing(admin);
    setForm({ username: admin.username, email: admin.email, password: '', role: admin.role, status: admin.status });
    setShowForm(true);
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Delete this admin account?')) return;
    try {
      await deleteAdmin(id);
      fetchAdmins();
    } catch (err) {
      console.error(err);
    }
  };

  const handleToggleStatus = async (id: string, currentStatus: string) => {
    const newStatus = currentStatus === 'active' ? 'inactive' : 'active';
    try {
      await toggleAdminStatus(id, newStatus);
      fetchAdmins();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-white">Admin Management</h1>
        <button
          onClick={() => { setEditing(null); setForm({ username: '', email: '', password: '', role: 'admin', status: 'active' }); setShowForm(!showForm); }}
          className="px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-700 text-white text-sm font-medium"
        >
          {showForm ? 'Cancel' : '+ Add Admin'}
        </button>
      </div>

      {showForm && (
        <div className="bg-gray-800 rounded-2xl p-6 mb-6 space-y-4 max-w-lg">
          <h3 className="text-lg font-semibold text-white">{editing ? 'Edit Admin' : 'New Admin'}</h3>
          <div className="space-y-3">
            <input type="text" placeholder="Username" value={form.username}
              onChange={(e) => setForm({ ...form, username: e.target.value })}
              className="w-full px-4 py-2 rounded-xl bg-gray-700 text-white border border-gray-600 outline-none" required />
            <input type="email" placeholder="Email" value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="w-full px-4 py-2 rounded-xl bg-gray-700 text-white border border-gray-600 outline-none" required />
            <input type="password" placeholder={editing ? 'Leave empty to keep current' : 'Password'} value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              className="w-full px-4 py-2 rounded-xl bg-gray-700 text-white border border-gray-600 outline-none"
              required={!editing} />
            <select value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })}
              className="w-full px-4 py-2 rounded-xl bg-gray-700 text-white border border-gray-600 outline-none">
              <option value="admin">Admin</option>
              <option value="super_admin">Super Admin</option>
              <option value="moderator">Moderator</option>
            </select>
          </div>
          <button onClick={handleSave} disabled={saving || !form.username || !form.email || (!editing && !form.password)}
            className="px-6 py-2 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-medium disabled:opacity-50">
            {saving ? 'Saving...' : editing ? 'Update' : 'Create'}
          </button>
        </div>
      )}

      {loading ? (
        <div className="text-center py-12 text-gray-400">Loading admins...</div>
      ) : admins.length === 0 ? (
        <div className="text-center py-12 text-gray-500">No admins found.</div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left text-gray-300">
            <thead className="bg-gray-800 text-gray-400 uppercase text-xs">
              <tr>
                <th className="px-4 py-3 rounded-l-xl">Username</th>
                <th className="px-4 py-3">Email</th>
                <th className="px-4 py-3">Role</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Last Login</th>
                <th className="px-4 py-3 rounded-r-xl">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-800">
              {admins.map((a) => (
                <tr key={a._id} className="hover:bg-gray-800/50">
                  <td className="px-4 py-3 font-medium text-white">{a.username}</td>
                  <td className="px-4 py-3 text-gray-400">{a.email}</td>
                  <td className="px-4 py-3">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      a.role === 'super_admin' ? 'bg-purple-600/20 text-purple-400' :
                      a.role === 'admin' ? 'bg-blue-600/20 text-blue-400' :
                      'bg-gray-600/20 text-gray-400'
                    }`}>{a.role}</span>
                  </td>
                  <td className="px-4 py-3">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      a.status === 'active' ? 'bg-green-600/20 text-green-400' : 'bg-red-600/20 text-red-400'
                    }`}>{a.status}</span>
                  </td>
                  <td className="px-4 py-3 text-gray-500 text-xs">{a.lastLogin ? new Date(a.lastLogin).toLocaleDateString() : 'Never'}</td>
                  <td className="px-4 py-3">
                    <div className="flex gap-2">
                      <button onClick={() => handleEdit(a)} className="px-3 py-1.5 rounded-xl bg-blue-600/20 text-blue-400 text-xs hover:bg-blue-600/30">Edit</button>
                      <button onClick={() => handleToggleStatus(a._id, a.status)} className="px-3 py-1.5 rounded-xl bg-yellow-600/20 text-yellow-400 text-xs hover:bg-yellow-600/30">
                        {a.status === 'active' ? 'Deactivate' : 'Activate'}
                      </button>
                      <button onClick={() => handleDelete(a._id)} className="px-3 py-1.5 rounded-xl bg-red-600/20 text-red-400 text-xs hover:bg-red-600/30">Delete</button>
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

export default Admins;
