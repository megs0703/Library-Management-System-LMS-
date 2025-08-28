import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { booksAPI, transactionsAPI } from '../services/api';

const Dashboard: React.FC = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState({
    totalBooks: 0,
    availableBooks: 0,
    issuedBooks: 0,
    overdueBooks: 0
  });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const booksResponse = await booksAPI.getAll();
        const books = booksResponse.data;
        
        const totalBooks = books.length;
        const availableBooks = books.filter((book: any) => book.status === 'available').length;
        const issuedBooks = books.filter((book: any) => book.status === 'issued').length;
        
        let overdueBooks = 0;
        if (user?.role === 'Admin' || user?.role === 'Librarian') {
          const overdueResponse = await transactionsAPI.getOverdue();
          overdueBooks = overdueResponse.data.length;
        }

        setStats({ totalBooks, availableBooks, issuedBooks, overdueBooks });
      } catch (error) {
        console.error('Error fetching stats:', error);
      }
    };

    fetchStats();
  }, [user]);

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good Morning';
    if (hour < 17) return 'Good Afternoon';
    return 'Good Evening';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-red-50">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='0.1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
        }}></div>
      </div>

      <div className="relative container mx-auto px-4 py-8">
        {/* Welcome Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-24 h-24 bg-gradient-to-br from-amber-600 to-orange-700 rounded-3xl mb-6 shadow-2xl transform rotate-3">
            <svg className="w-12 h-12 text-white" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2L2 7v10c0 5.55 3.84 10 9 11 1.04.18 2.07.26 3.09.26.69 0 1.37-.06 2.04-.17C21.16 17 24 12.55 24 7V7L12 2zM12 4.44L20 8.44v8.56c0 4.18-2.95 7.8-7 8.93-.35.08-.7.14-1.06.18-.31.03-.63.05-.94.05-.31 0-.63-.02-.94-.05C7.95 24.8 5 21.18 5 17V8.44L12 4.44z"/>
              <path d="M8 10h8v2H8zm0 3h8v2H8zm0 3h5v2H8z"/>
            </svg>
          </div>
          <h1 className="text-5xl font-bold bg-gradient-to-r from-amber-800 via-orange-700 to-red-700 bg-clip-text text-transparent mb-4">
            {getGreeting()}, {user?.username}!
          </h1>
          <p className="text-xl text-amber-700 font-medium">
            Welcome to your vintage library sanctuary
          </p>
          <div className="w-32 h-1 bg-gradient-to-r from-amber-400 to-orange-500 mx-auto mt-4 rounded-full"></div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {/* Total Books */}
          <div className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-xl border border-amber-100 p-6 transform hover:scale-105 transition-all duration-300">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-amber-700 font-semibold text-sm uppercase tracking-wide">Total Collection</p>
                <p className="text-3xl font-bold text-amber-900 mt-2">{stats.totalBooks}</p>
                <p className="text-amber-600 text-sm mt-1">Books in library</p>
              </div>
              <div className="w-16 h-16 bg-gradient-to-br from-amber-500 to-orange-600 rounded-2xl flex items-center justify-center shadow-lg">
                <svg className="w-10 h-10 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M18 2H6c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zM9 4h2v5l-1-.75L9 9V4zm9 16H6V4h1v9l3.5-2.625L14 12.5V4h4v16z"/>
                  <circle cx="12" cy="14" r="1.5" fill="currentColor"/>
                  <path d="M8 16h8v1H8z" fill="currentColor"/>
                  <path d="M8 18h6v1H8z" fill="currentColor"/>
                </svg>
              </div>
            </div>
          </div>

          {/* Available Books */}
          <div className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-xl border border-green-100 p-6 transform hover:scale-105 transition-all duration-300">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-green-700 font-semibold text-sm uppercase tracking-wide">Available</p>
                <p className="text-3xl font-bold text-green-900 mt-2">{stats.availableBooks}</p>
                <p className="text-green-600 text-sm mt-1">Ready to borrow</p>
              </div>
              <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl flex items-center justify-center shadow-lg">
                <svg className="w-10 h-10 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z"/>
                  <path d="M12 6c-3.31 0-6 2.69-6 6 0 1.66.67 3.16 1.76 4.24l1.42-1.42C8.45 14.09 8 13.1 8 12c0-2.21 1.79-4 4-4s4 1.79 4 4c0 1.1-.45 2.09-1.18 2.82l1.42 1.42C17.33 15.16 18 13.66 18 12c0-3.31-2.69-6-6-6z"/>
                  <circle cx="12" cy="12" r="2" fill="currentColor"/>
                </svg>
              </div>
            </div>
          </div>

          {/* Issued Books */}
          <div className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-xl border border-blue-100 p-6 transform hover:scale-105 transition-all duration-300">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-blue-700 font-semibold text-sm uppercase tracking-wide">Currently Out</p>
                <p className="text-3xl font-bold text-blue-900 mt-2">{stats.issuedBooks}</p>
                <p className="text-blue-600 text-sm mt-1">Books in circulation</p>
              </div>
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center shadow-lg">
                <svg className="w-10 h-10 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2z"/>
                  <path d="M7 7h10v2H7zm0 4h10v2H7zm0 4h7v2H7z" fill="white" opacity="0.8"/>
                  <path d="M16 15l3 3-3 3" stroke="white" strokeWidth="2" fill="none"/>
                  <circle cx="18" cy="18" r="1" fill="white"/>
                </svg>
              </div>
            </div>
          </div>

          {/* Overdue Books */}
          {(user?.role === 'Admin' || user?.role === 'Librarian') && (
            <div className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-xl border border-red-100 p-6 transform hover:scale-105 transition-all duration-300">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-red-700 font-semibold text-sm uppercase tracking-wide">Overdue</p>
                  <p className="text-3xl font-bold text-red-900 mt-2">{stats.overdueBooks}</p>
                  <p className="text-red-600 text-sm mt-1">Need attention</p>
                </div>
                <div className="w-16 h-16 bg-gradient-to-br from-red-500 to-rose-600 rounded-2xl flex items-center justify-center shadow-lg">
                  <svg className="w-10 h-10 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/>
                    <path d="M11 7h2v6h-2z" fill="white" opacity="0.3"/>
                    <circle cx="12" cy="16" r="1" fill="white"/>
                  </svg>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Quick Actions */}
        <div className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-2xl border border-amber-100 p-8">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold bg-gradient-to-r from-amber-800 to-orange-700 bg-clip-text text-transparent mb-2">
              Library Services
            </h2>
            <p className="text-amber-700 font-medium">Explore our digital catalog and services</p>
            <div className="w-24 h-1 bg-gradient-to-r from-amber-400 to-orange-500 mx-auto mt-4 rounded-full"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Browse Books */}
            <a
              href="/books"
              className="group bg-gradient-to-br from-amber-100 to-orange-100 hover:from-amber-200 hover:to-orange-200 border-2 border-amber-200 rounded-2xl p-6 transition-all duration-300 transform hover:scale-105 hover:shadow-xl"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-amber-600 to-orange-700 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <svg className="w-7 h-7 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M18 2H6c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2z"/>
                    <path d="M8 6h8v1H8zm0 3h8v1H8zm0 3h6v1H8z" fill="white" opacity="0.9"/>
                    <path d="M12 15l-2 2h4l-2-2z" fill="white" opacity="0.7"/>
                    <circle cx="12" cy="19" r="1" fill="white" opacity="0.8"/>
                  </svg>
                </div>
                <svg className="w-5 h-5 text-amber-600 group-hover:translate-x-1 transition-transform duration-300" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-amber-900 mb-2">Browse Catalog</h3>
              <p className="text-amber-700">Discover and search through our extensive book collection</p>
            </a>
            
            {(user?.role === 'Admin' || user?.role === 'Librarian') && (
              <>
                {/* Manage Members */}
                <a
                  href="/members"
                  className="group bg-gradient-to-br from-green-100 to-emerald-100 hover:from-green-200 hover:to-emerald-200 border-2 border-green-200 rounded-2xl p-6 transition-all duration-300 transform hover:scale-105 hover:shadow-xl"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-green-600 to-emerald-700 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      <svg className="w-7 h-7 text-white" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z"/>
                        <path d="M8 8h8v1H8zm0 2h8v1H8zm0 2h6v1H8z" fill="white" opacity="0.8"/>
                        <path d="M12 14c-2 0-3.5 1-3.5 2.5S10 19 12 19s3.5-1 3.5-2.5S14 14 12 14z" fill="white" opacity="0.9"/>
                        <circle cx="12" cy="10" r="1.5" fill="white"/>
                      </svg>
                    </div>
                    <svg className="w-5 h-5 text-green-600 group-hover:translate-x-1 transition-transform duration-300" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold text-green-900 mb-2">Member Registry</h3>
                  <p className="text-green-700">Manage library members and their information</p>
                </a>
                
                {/* Transactions */}
                <a
                  href="/transactions"
                  className="group bg-gradient-to-br from-blue-100 to-indigo-100 hover:from-blue-200 hover:to-indigo-200 border-2 border-blue-200 rounded-2xl p-6 transition-all duration-300 transform hover:scale-105 hover:shadow-xl"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-indigo-700 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      <svg className="w-7 h-7 text-white" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2z"/>
                        <path d="M7 7h10v2H7zm0 4h8v2H7zm0 4h6v2H7z" fill="white" opacity="0.8"/>
                        <path d="M16 11l3 3-3 3v-2h-3v-2h3v-2z" fill="white" opacity="0.9"/>
                        <circle cx="17" cy="17" r="1" fill="white"/>
                      </svg>
                    </div>
                    <svg className="w-5 h-5 text-blue-600 group-hover:translate-x-1 transition-transform duration-300" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold text-blue-900 mb-2">Book Circulation</h3>
                  <p className="text-blue-700">Issue and return books, manage transactions</p>
                </a>
              </>
            )}
          </div>
        </div>

        {/* Footer Quote */}
        <div className="text-center mt-12">
          <blockquote className="text-lg italic text-amber-700 font-medium">
            "A library is not a luxury but one of the necessities of life."
          </blockquote>
          <p className="text-amber-600 mt-2">— Henry Ward Beecher</p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;