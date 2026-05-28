import React, { useState, useEffect } from 'react';
import UserForm from '../components/UserForm';
import UserTable from '../components/UserTable';
import type { User } from '../types';
import { getUsers, createUser, deleteUser } from '../services/userService';

const UsersPage: React.FC = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const response = await getUsers();
      setUsers(response.data);
      setError(null);
    } catch (err) {
      setError('Failed to fetch users. Is the backend running?');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleCreateUser = async (user: User) => {
    try {
      await createUser(user);
      fetchUsers();
    } catch (err: any) {
      if (err.response && err.response.status === 400) {
        alert('Validation error: ' + (err.response.data.message || 'Check fields'));
      } else {
        alert('Error creating user');
      }
    }
  };

  const handleDeleteUser = async (id: string) => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      try {
        await deleteUser(id);
        fetchUsers();
      } catch (err) {
        alert('Error deleting user');
      }
    }
  };

  return (
    <div className="container mx-auto px-6 py-8 animate-fade-in">
      <div className="mb-10">
        <h1 className="text-3xl font-black text-secondary-900 tracking-tight">User Management</h1>
        <p className="text-secondary-500">Add and manage application users</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 items-start">
        <div className="lg:col-span-1 glass-card p-8">
          <h2 className="text-xl font-bold text-secondary-900 mb-6">Register User</h2>
          <UserForm onSubmit={handleCreateUser} />
        </div>
        <div className="lg:col-span-2 glass-card p-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-secondary-900">Registered Users</h2>
            <div className="text-xs font-bold text-primary-600 bg-primary-50 px-2 py-1 rounded">
              {users.length} TOTAL
            </div>
          </div>
          {loading ? (
            <div className="flex items-center justify-center py-20">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
            </div>
          ) : error ? (
            <div className="bg-red-50 border border-red-100 text-red-600 p-4 rounded-xl text-sm">
              {error}
            </div>
          ) : (
            <UserTable users={users} onDelete={handleDeleteUser} />
          )}
        </div>
      </div>
    </div>
  );
};

export default UsersPage;
