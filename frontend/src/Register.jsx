import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from './api';

function Register() {
  const [formData, setFormData] = useState({
    first_name: '', last_name: '', email: '', password: '', 
    university_name: '', gender: 'Male', year_joined: new Date().getFullYear().toString()
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleRegister = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await api.post('register', formData);
      if (response.data && response.data.token) {
        localStorage.setItem('token', response.data.token);
        localStorage.setItem('user', JSON.stringify(response.data.user));
        navigate('/dashboard');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed. Please check your data.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-900 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl w-full bg-slate-800 rounded-3xl shadow-2xl overflow-hidden border border-slate-700/50">
        <div className="p-8 sm:p-12">
          <div className="text-center mb-10">
            <div className="mx-auto h-12 w-12 bg-indigo-500 rounded-xl flex items-center justify-center mb-4 transform rotate-3">
              <svg className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
              </svg>
            </div>
            <h2 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">Join the Academic Hub</h2>
            <p className="mt-3 text-lg text-slate-400">Start managing your details securely.</p>
          </div>
          
          {error && (
            <div className="bg-red-500/10 border-l-4 border-red-500 text-red-400 px-4 py-3 rounded mb-8 animate-pulse text-sm">
              <p className="font-medium">Error</p>
              <p>{error}</p>
            </div>
          )}

          <form onSubmit={handleRegister} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div class="space-y-1">
                <label className="text-sm font-medium text-slate-300">First Name</label>
                <input type="text" name="first_name" required onChange={handleChange} className="w-full px-4 py-3 bg-slate-900 border border-slate-700 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-white placeholder-slate-500 outline-none transition-all hover:bg-slate-800 focus:bg-slate-800" placeholder="John" />
              </div>
              <div class="space-y-1">
                <label className="text-sm font-medium text-slate-300">Last Name</label>
                <input type="text" name="last_name" required onChange={handleChange} className="w-full px-4 py-3 bg-slate-900 border border-slate-700 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-white placeholder-slate-500 outline-none transition-all hover:bg-slate-800 focus:bg-slate-800" placeholder="Doe" />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div class="space-y-1">
                <label className="text-sm font-medium text-slate-300">Email Address</label>
                <input type="email" name="email" required onChange={handleChange} className="w-full px-4 py-3 bg-slate-900 border border-slate-700 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-white placeholder-slate-500 outline-none transition-all hover:bg-slate-800 focus:bg-slate-800" placeholder="john.doe@example.com" />
              </div>
              <div class="space-y-1">
                <label className="text-sm font-medium text-slate-300">Account Password</label>
                <input type="password" name="password" required onChange={handleChange} className="w-full px-4 py-3 bg-slate-900 border border-slate-700 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-white placeholder-slate-500 outline-none transition-all hover:bg-slate-800 focus:bg-slate-800" placeholder="••••••••" />
              </div>
            </div>

            <div className="relative py-4">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-slate-700"></div>
              </div>
              <div className="relative justify-center flex">
                <span className="bg-slate-800 px-4 text-sm text-slate-400 font-medium">Academic Info</span>
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-sm font-medium text-slate-300">University Name</label>
              <input type="text" name="university_name" required onChange={handleChange} className="w-full px-4 py-3 bg-slate-900 border border-slate-700 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-white placeholder-slate-500 outline-none transition-all hover:bg-slate-800 focus:bg-slate-800" placeholder="Harvard University" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div class="space-y-1">
                <label className="text-sm font-medium text-slate-300">Gender</label>
                <select name="gender" required onChange={handleChange} className="w-full px-4 py-3 bg-slate-900 border border-slate-700 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-white outline-none transition-all hover:bg-slate-800 focus:bg-slate-800">
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </div>
              <div class="space-y-1">
                <label className="text-sm font-medium text-slate-300">Year Joined</label>
                <input type="number" name="year_joined" required onChange={handleChange} value={formData.year_joined} min="1900" max="2100" className="w-full px-4 py-3 bg-slate-900 border border-slate-700 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-white outline-none transition-all hover:bg-slate-800 focus:bg-slate-800" />
              </div>
            </div>

            <div className="pt-4 flex flex-col sm:flex-row gap-4">
              <button disabled={loading} type="submit" className="w-full flex-1 justify-center py-4 px-4 rounded-xl shadow-lg text-sm font-bold text-white bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 focus:ring-offset-slate-900 transition-all transform hover:-translate-y-1 disabled:opacity-50 disabled:cursor-not-allowed">
                {loading ? 'Processing...' : 'Complete Registration'}
              </button>
              <Link to="/login" className="w-full flex-1 flex justify-center py-4 px-4 rounded-xl shadow-md text-sm font-semibold text-slate-300 bg-slate-700/50 hover:bg-slate-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-slate-500 focus:ring-offset-slate-900 transition-all border border-slate-600">
                Sign In Instead
              </Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Register;
