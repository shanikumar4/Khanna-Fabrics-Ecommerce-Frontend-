import { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import AdminLayout from '../../layouts/AdminLayout';
import { getAllUsers } from '../../api/auth.api';
import { formatDate } from '../../utils/formatDate';

const UsersAdmin = () => {
  const [users, setUsers]     = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch]   = useState('');

  useEffect(() => {
    getAllUsers()
      .then(d => setUsers(d.users || d || []))
      .catch(() => setUsers([]))
      .finally(() => setLoading(false));
  }, []);

  const filtered = users.filter(u =>
    !search ||
    u.fullName?.toLowerCase().includes(search.toLowerCase()) ||
    u.email?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <AdminLayout>
      <Helmet><title>Users — Admin · Khanna Fabrics</title></Helmet>
      <h1 className="font-display text-3xl text-bark mb-6">Users</h1>
      <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search by name or email…"
        className="border border-border rounded-lg px-4 py-2.5 text-sm font-body mb-6 w-72 focus:outline-none focus:ring-2 focus:ring-terracotta/30" />
      <div className="bg-white rounded-2xl border-hairline overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm font-body">
            <thead className="bg-cream-dark">
              <tr>{['Name','Email','Mobile','Role','Status','Joined'].map(h => (
                <th key={h} className="text-left text-label text-bark-light px-5 py-3">{h}</th>
              ))}</tr>
            </thead>
            <tbody className="divide-y divide-border">
              {loading ? Array.from({length:6}).map((_,i) => (
                <tr key={i}><td colSpan={6} className="px-5 py-4"><div className="h-4 shimmer-bg rounded" /></td></tr>
              )) : filtered.map(u => (
                <tr key={u._id} className="hover:bg-cream transition-colors">
                  <td className="px-5 py-4 font-medium text-bark">{u.fullName}</td>
                  <td className="px-5 py-4 text-bark-light">{u.email}</td>
                  <td className="px-5 py-4 text-bark-light">{u.mobile}</td>
                  <td className="px-5 py-4">
                    <span className={`text-xs font-semibold px-2.5 py-1 rounded-full border ${u.role==='admin'?'bg-purple-50 text-purple-700 border-purple-200':'bg-blue-50 text-blue-700 border-blue-200'}`}>
                      {u.role}
                    </span>
                  </td>
                  <td className="px-5 py-4">
                    <span className={`text-xs font-semibold px-2.5 py-1 rounded-full border ${u.isBlocked?'bg-red-50 text-red-700 border-red-200':'bg-green-50 text-green-700 border-green-200'}`}>
                      {u.isBlocked?'Blocked':'Active'}
                    </span>
                  </td>
                  <td className="px-5 py-4 text-bark-light">{formatDate(u.createdAt)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </AdminLayout>
  );
};

export default UsersAdmin;
