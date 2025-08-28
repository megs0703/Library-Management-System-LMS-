import React, { useState, useEffect } from 'react';
import { transactionsAPI, booksAPI, membersAPI } from '../services/api';
import { Transaction, Book, Member } from '../types';

const Transactions: React.FC = () => {
  const [activeTransactions, setActiveTransactions] = useState<Transaction[]>([]);
  const [overdueTransactions, setOverdueTransactions] = useState<Transaction[]>([]);
  const [books, setBooks] = useState<Book[]>([]);
  const [members, setMembers] = useState<Member[]>([]);
  const [showIssueForm, setShowIssueForm] = useState(false);
  const [showReturnForm, setShowReturnForm] = useState(false);
  const [selectedTransaction, setSelectedTransaction] = useState<Transaction | null>(null);
  const [issueForm, setIssueForm] = useState({
    book_id: '',
    member_id: ''
  });
  const [returnForm, setReturnForm] = useState({
    transaction_id: '',
    fine: 0
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [activeRes, overdueRes, booksRes, membersRes] = await Promise.all([
        transactionsAPI.getActive(),
        transactionsAPI.getOverdue(),
        booksAPI.getAll(),
        membersAPI.getAll()
      ]);

      setActiveTransactions(activeRes.data);
      setOverdueTransactions(overdueRes.data);
      setBooks(booksRes.data);
      setMembers(membersRes.data);
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  };

  const handleIssueBook = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await transactionsAPI.issue({
        book_id: parseInt(issueForm.book_id),
        member_id: parseInt(issueForm.member_id)
      });
      setIssueForm({ book_id: '', member_id: '' });
      setShowIssueForm(false);
      fetchData();
    } catch (error) {
      console.error('Error issuing book:', error);
    }
  };

  const handleReturnBook = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await transactionsAPI.return({
        transaction_id: parseInt(returnForm.transaction_id),
        fine: returnForm.fine
      });
      setReturnForm({ transaction_id: '', fine: 0 });
      setShowReturnForm(false);
      setSelectedTransaction(null);
      fetchData();
    } catch (error) {
      console.error('Error returning book:', error);
    }
  };

  const availableBooks = books.filter(book => book.status === 'available');

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-900">Transactions</h1>
        <button
          onClick={() => setShowIssueForm(true)}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg"
        >
          Issue Book
        </button>
      </div>

      {showIssueForm && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg w-full max-w-md">
            <h2 className="text-xl font-bold mb-4">Issue Book</h2>
            <form onSubmit={handleIssueBook}>
              <div className="space-y-4">
                <select
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  value={issueForm.book_id}
                  onChange={(e) => setIssueForm({ ...issueForm, book_id: e.target.value })}
                >
                  <option value="">Select Book</option>
                  {availableBooks.map((book) => (
                    <option key={book.book_id} value={book.book_id}>
                      {book.title} by {book.author}
                    </option>
                  ))}
                </select>
                <select
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  value={issueForm.member_id}
                  onChange={(e) => setIssueForm({ ...issueForm, member_id: e.target.value })}
                >
                  <option value="">Select Member</option>
                  {members.map((member) => (
                    <option key={member.member_id} value={member.member_id}>
                      {member.name} ({member.membership_type})
                    </option>
                  ))}
                </select>
              </div>
              <div className="flex gap-2 mt-6">
                <button
                  type="submit"
                  className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg"
                >
                  Issue Book
                </button>
                <button
                  type="button"
                  onClick={() => setShowIssueForm(false)}
                  className="flex-1 bg-gray-400 hover:bg-gray-500 text-white py-2 rounded-lg"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {showReturnForm && selectedTransaction && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg w-full max-w-md">
            <h2 className="text-xl font-bold mb-4">Return Book</h2>
            <div className="mb-4 p-3 bg-gray-50 rounded">
              <p><strong>Book:</strong> {selectedTransaction.title}</p>
              <p><strong>Member:</strong> {selectedTransaction.member_name}</p>
              <p><strong>Due Date:</strong> {new Date(selectedTransaction.due_date).toLocaleDateString()}</p>
            </div>
            <form onSubmit={handleReturnBook}>
              <div className="space-y-4">
                <input
                  type="number"
                  step="0.01"
                  min="0"
                  placeholder="Fine Amount (if any)"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  value={returnForm.fine}
                  onChange={(e) => setReturnForm({ 
                    ...returnForm, 
                    fine: parseFloat(e.target.value) || 0,
                    transaction_id: selectedTransaction.transaction_id.toString()
                  })}
                />
              </div>
              <div className="flex gap-2 mt-6">
                <button
                  type="submit"
                  className="flex-1 bg-green-600 hover:bg-green-700 text-white py-2 rounded-lg"
                >
                  Return Book
                </button>
                <button
                  type="button"
                  onClick={() => { setShowReturnForm(false); setSelectedTransaction(null); }}
                  className="flex-1 bg-gray-400 hover:bg-gray-500 text-white py-2 rounded-lg"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {overdueTransactions.length > 0 && (
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-red-600 mb-4">Overdue Books</h2>
          <div className="bg-white shadow rounded-lg overflow-hidden">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-red-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Book</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Member</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Due Date</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {overdueTransactions.map((transaction) => (
                  <tr key={transaction.transaction_id}>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      {transaction.title}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {transaction.member_name}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-red-600">
                      {new Date(transaction.due_date).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <button
                        onClick={() => { setSelectedTransaction(transaction); setShowReturnForm(true); }}
                        className="text-green-600 hover:text-green-900"
                      >
                        Return
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      <div>
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Active Transactions</h2>
        <div className="bg-white shadow rounded-lg overflow-hidden">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Book</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Member</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Issue Date</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Due Date</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {activeTransactions.map((transaction) => (
                <tr key={transaction.transaction_id}>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    {transaction.title}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {transaction.member_name}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {new Date(transaction.issue_date).toLocaleDateString()}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {new Date(transaction.due_date).toLocaleDateString()}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <button
                      onClick={() => { setSelectedTransaction(transaction); setShowReturnForm(true); }}
                      className="text-green-600 hover:text-green-900"
                    >
                      Return
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {activeTransactions.length === 0 && overdueTransactions.length === 0 && (
        <div className="text-center py-8">
          <p className="text-gray-500">No active transactions found.</p>
        </div>
      )}
    </div>
  );
};

export default Transactions;