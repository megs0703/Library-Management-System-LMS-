import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { authAPI } from '../services/api';

const Login: React.FC = () => {
  const [credentials, setCredentials] = useState({ username: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response = await authAPI.login(credentials);
      login(response.data.token, response.data.user);
    } catch (error: any) {
      setError(error.response?.data?.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-100 via-amber-100 to-orange-200 flex items-center justify-center p-4 relative">
      {/* Vintage Book Spines */}
      <div className="absolute left-0 top-0 h-full w-16 bg-gradient-to-b from-amber-800 via-yellow-800 to-orange-900 opacity-30">
        <div className="h-full flex flex-col justify-around p-2">
          <div className="h-20 bg-gradient-to-r from-amber-900 to-yellow-900 rounded-r-lg shadow-lg"></div>
          <div className="h-16 bg-gradient-to-r from-orange-900 to-red-900 rounded-r-lg shadow-lg"></div>
          <div className="h-24 bg-gradient-to-r from-yellow-900 to-amber-900 rounded-r-lg shadow-lg"></div>
        </div>
      </div>
      
      <div className="absolute right-0 top-0 h-full w-16 bg-gradient-to-b from-orange-800 via-amber-800 to-yellow-900 opacity-30">
        <div className="h-full flex flex-col justify-around p-2">
          <div className="h-22 bg-gradient-to-l from-amber-900 to-orange-900 rounded-l-lg shadow-lg"></div>
          <div className="h-16 bg-gradient-to-l from-yellow-900 to-amber-900 rounded-l-lg shadow-lg"></div>
          <div className="h-20 bg-gradient-to-l from-red-900 to-yellow-900 rounded-l-lg shadow-lg"></div>
        </div>
      </div>

      <div className="relative w-full max-w-md">
        {/* Decorative Elements */}
        <div className="absolute -top-8 -left-8 w-16 h-16 bg-amber-300 rounded-full opacity-20 animate-pulse"></div>
        <div className="absolute -bottom-8 -right-8 w-20 h-20 bg-yellow-300 rounded-full opacity-20 animate-pulse delay-1000"></div>
        
        {/* Main Card */}
        <div className="bg-gradient-to-br from-yellow-50 to-amber-50 backdrop-blur-sm rounded-3xl shadow-2xl border-4 border-amber-300 p-8 relative overflow-hidden">
          {/* Decorative Border */}
          <div className="absolute inset-0 rounded-3xl border-2 border-gradient-to-r from-amber-200 to-orange-200 opacity-30"></div>
          
          {/* Header */}
          <div className="text-center mb-8">
            {/* Library Icon */}
            <div className="mx-auto w-24 h-24 bg-gradient-to-br from-amber-800 via-yellow-800 to-orange-900 rounded-2xl flex items-center justify-center mb-6 shadow-2xl transform rotate-3 border-4 border-amber-600">
              <svg className="w-10 h-10 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2L2 7v10c0 5.55 3.84 10 9 11 1.04.18 2.07.26 3.09.26.69 0 1.37-.06 2.04-.17C21.16 17 24 12.55 24 7V7L12 2zM12 4.44L20 8.44v8.56c0 4.18-2.95 7.8-7 8.93-.35.08-.7.14-1.06.18-.31.03-.63.05-.94.05-.31 0-.63-.02-.94-.05C7.95 24.8 5 21.18 5 17V8.44L12 4.44z"/>
                <path d="M8 10h8v2H8zm0 3h8v2H8zm0 3h5v2H8z"/>
              </svg>
            </div>
            
            <h1 className="text-5xl font-bold bg-gradient-to-r from-amber-900 via-yellow-800 to-orange-800 bg-clip-text text-transparent mb-2 font-serif">
              Sacred Library
            </h1>
            <p className="text-amber-800 font-semibold text-xl tracking-wider font-serif italic">
              Christian Resource Center
            </p>
            <p className="text-amber-700 font-medium text-sm mt-2">
              Bibles • Missionary Stories • Hymns • Choruses
            </p>
            <div className="w-32 h-2 bg-gradient-to-r from-amber-600 via-yellow-600 to-orange-600 mx-auto mt-4 rounded-full shadow-lg"></div>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-4">
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <svg className="h-5 w-5 text-amber-600" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                  </svg>
                </div>
                <input
                  type="text"
                  required
                  className="w-full pl-12 pr-4 py-4 bg-amber-50/50 border-2 border-amber-200 rounded-2xl focus:border-amber-500 focus:bg-white transition-all duration-300 text-amber-900 placeholder-amber-600 font-medium shadow-inner"
                  placeholder="Username"
                  value={credentials.username}
                  onChange={(e) => setCredentials({ ...credentials, username: e.target.value })}
                />
              </div>
              
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <svg className="h-5 w-5 text-amber-600" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
                  </svg>
                </div>
                <input
                  type="password"
                  required
                  className="w-full pl-12 pr-4 py-4 bg-amber-50/50 border-2 border-amber-200 rounded-2xl focus:border-amber-500 focus:bg-white transition-all duration-300 text-amber-900 placeholder-amber-600 font-medium shadow-inner"
                  placeholder="Password"
                  value={credentials.password}
                  onChange={(e) => setCredentials({ ...credentials, password: e.target.value })}
                />
              </div>
            </div>

            {error && (
              <div className="bg-red-50 border-l-4 border-red-400 p-4 rounded-r-xl">
                <div className="flex">
                  <svg className="h-5 w-5 text-red-400 mr-2" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                  </svg>
                  <p className="text-red-700 font-medium">{error}</p>
                </div>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-amber-800 via-yellow-800 to-orange-800 hover:from-amber-900 hover:via-yellow-900 hover:to-orange-900 text-white font-bold py-5 px-6 rounded-2xl transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:transform-none border-2 border-amber-700 font-serif text-lg shadow-2xl"
            >
              <div className="flex items-center justify-center space-x-2">
                {loading ? (
                  <>
                    <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    <span>Entering Library...</span>
                  </>
                ) : (
                  <>
                    <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
                    </svg>
                    <span>Enter Library</span>
                  </>
                )}
              </div>
            </button>
          </form>

          {/* Default Credentials */}
          <div className="mt-8 p-6 bg-gradient-to-r from-amber-100 via-yellow-100 to-orange-100 rounded-2xl border-3 border-amber-400 shadow-lg">
            <div className="text-center">
              <p className="text-amber-900 font-bold mb-3 text-lg font-serif">✝️ Sacred Library Access</p>
              <div className="flex justify-center space-x-6 text-sm">
                <div className="bg-gradient-to-r from-yellow-100 to-amber-100 border-2 border-amber-300 px-4 py-2 rounded-xl shadow-md">
                  <span className="text-amber-800 font-semibold font-serif">Username:</span>
                  <span className="text-amber-900 font-bold ml-2 font-mono">admin</span>
                </div>
                <div className="bg-gradient-to-r from-yellow-100 to-amber-100 border-2 border-amber-300 px-4 py-2 rounded-xl shadow-md">
                  <span className="text-amber-800 font-semibold font-serif">Password:</span>
                  <span className="text-amber-900 font-bold ml-2 font-mono">password</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;