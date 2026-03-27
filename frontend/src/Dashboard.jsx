import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from './api';
import { Users, GraduationCap, LogOut, Loader2 } from 'lucide-react';

function Dashboard() {
  const [users, setUsers] = useState([]);
  const [teachers, setTeachers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [activeTab, setActiveTab] = useState('users');
  const navigate = useNavigate();

  const currentUser = JSON.parse(localStorage.getItem('user') || '{}');

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const [usersRes, teachersRes] = await Promise.all([
          api.get('users'),
          api.get('teachers')
        ]);
        setUsers(usersRes.data);
        setTeachers(teachersRes.data);
      } catch (err) {
        if (err.response?.status === 401) {
          handleLogout();
        } else {
          setError('Failed to fetch data.');
        }
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-slate-900 text-white">
      {/* Navbar */}
      <nav className="bg-slate-800 border-b border-slate-700 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3">
              <div className="bg-indigo-500 p-2 rounded-lg">
                <GraduationCap className="h-6 w-6 text-white" />
              </div>
              <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-purple-400">
                Academic Hub
              </span>
            </div>
            <div className="flex items-center space-x-6">
              <span className="text-slate-300 hidden sm:inline-block">
                Welcome, <span className="font-semibold text-white">{currentUser.first_name}</span>
              </span>
              <button 
                onClick={handleLogout}
                className="flex items-center space-x-2 bg-slate-700 hover:bg-red-500/20 hover:text-red-400 text-slate-300 px-4 py-2 rounded-xl transition-all border border-slate-600 hover:border-red-500/50"
              >
                <LogOut className="h-4 w-4" />
                <span>Logout</span>
              </button>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header Setup */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Dashboard Overview</h1>
          <p className="text-slate-400">View and manage system records</p>
        </div>

        {error && (
          <div className="bg-red-500/10 border-l-4 border-red-500 text-red-500 p-4 mb-6 rounded">
            {error}
          </div>
        )}

        {/* Custom Tabs */}
        <div className="flex space-x-2 mb-6 bg-slate-800/50 p-1.5 rounded-2xl w-fit border border-slate-700">
          <button
            onClick={() => setActiveTab('users')}
            className={`flex items-center space-x-2 px-6 py-2.5 rounded-xl font-medium transition-all ${activeTab === 'users' ? 'bg-indigo-500 text-white shadow-md' : 'text-slate-400 hover:text-white hover:bg-slate-700/50'}`}
          >
            <Users className="h-4 w-4" />
            <span>Auth Users</span>
          </button>
          <button
            onClick={() => setActiveTab('teachers')}
            className={`flex items-center space-x-2 px-6 py-2.5 rounded-xl font-medium transition-all ${activeTab === 'teachers' ? 'bg-indigo-500 text-white shadow-md' : 'text-slate-400 hover:text-white hover:bg-slate-700/50'}`}
          >
            <GraduationCap className="h-4 w-4" />
            <span>Teachers List</span>
          </button>
        </div>

        {/* Tables Region */}
        <div className="bg-slate-800 rounded-3xl shadow-xl border border-slate-700/50 overflow-hidden">
          {loading ? (
             <div className="flex flex-col justify-center items-center h-64 text-slate-400">
               <Loader2 className="h-10 w-10 animate-spin text-indigo-500 mb-4" />
               Fetching records...
             </div>
          ) : (
            <div className="overflow-x-auto">
              {activeTab === 'users' && (
                <table className="min-w-full divide-y divide-slate-700/50">
                  <thead className="bg-slate-900/50">
                    <tr>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-slate-400 uppercase tracking-wider">ID</th>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-slate-400 uppercase tracking-wider">User</th>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-slate-400 uppercase tracking-wider">Email</th>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-slate-400 uppercase tracking-wider">Joined At</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-700/50 bg-slate-800">
                    {users.map((item) => (
                      <tr key={item.id} className="hover:bg-slate-700/30 transition-colors">
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-400">#{item.id}</td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm font-medium text-white">{item.first_name} {item.last_name}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-300">{item.email}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-400">
                            <span className="px-3 py-1 bg-slate-900 rounded-full border border-slate-700">
                                {new Date(item.created_at || new Date()).toLocaleDateString()}
                            </span>
                        </td>
                      </tr>
                    ))}
                    {users.length === 0 && (
                      <tr><td colSpan="4" className="px-6 py-8 text-center text-slate-500">No users found</td></tr>
                    )}
                  </tbody>
                </table>
              )}

              {activeTab === 'teachers' && (
                <table className="min-w-full divide-y divide-slate-700/50">
                  <thead className="bg-slate-900/50">
                    <tr>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-slate-400 uppercase tracking-wider">Teacher ID</th>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-slate-400 uppercase tracking-wider">Name</th>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-slate-400 uppercase tracking-wider">University</th>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-slate-400 uppercase tracking-wider">Gender</th>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-slate-400 uppercase tracking-wider">Year Joined</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-700/50 bg-slate-800">
                    {teachers.map((item) => (
                      <tr key={item.teacher_id} className="hover:bg-slate-700/30 transition-colors">
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-400">#{item.teacher_id}</td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm font-medium text-white">{item.first_name} {item.last_name}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-300">{item.university_name}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm">
                          <span className={`px-3 py-1 rounded-full text-xs font-medium border ${
                            item.gender === 'Male' ? 'bg-blue-500/10 text-blue-400 border-blue-500/20' : 
                            item.gender === 'Female' ? 'bg-pink-500/10 text-pink-400 border-pink-500/20' : 
                            'bg-purple-500/10 text-purple-400 border-purple-500/20'
                          }`}>
                            {item.gender}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-indigo-400">{item.year_joined}</td>
                      </tr>
                    ))}
                    {teachers.length === 0 && (
                      <tr><td colSpan="5" className="px-6 py-8 text-center text-slate-500">No teachers found</td></tr>
                    )}
                  </tbody>
                </table>
              )}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

export default Dashboard;
