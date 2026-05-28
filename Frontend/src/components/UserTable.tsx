import React from 'react';
import type { User } from '../types';

interface UserTableProps {
  users: User[];
  onDelete: (id: string) => void;
}

const UserTable: React.FC<UserTableProps> = ({ users, onDelete }) => {
  return (
    <div className="overflow-x-auto rounded-xl">
      <table className="min-w-full divide-y divide-secondary-100">
        <thead>
          <tr className="bg-secondary-50/50">
            <th className="py-4 px-6 text-left text-xs font-bold text-secondary-500 uppercase tracking-wider">Name</th>
            <th className="py-4 px-6 text-left text-xs font-bold text-secondary-500 uppercase tracking-wider">Document</th>
            <th className="py-4 px-6 text-left text-xs font-bold text-secondary-500 uppercase tracking-wider">Phone</th>
            <th className="py-4 px-6 text-right text-xs font-bold text-secondary-500 uppercase tracking-wider">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-secondary-50">
          {users.map((user) => (
            <tr key={user.id} className="hover:bg-primary-50/30 transition-colors">
              <td className="py-4 px-6">
                <div className="font-bold text-secondary-900">{user.firstName} {user.lastName}</div>
              </td>
              <td className="py-4 px-6 text-secondary-600 text-sm">{user.document}</td>
              <td className="py-4 px-6 text-secondary-600 text-sm">{user.phoneNumber}</td>
              <td className="py-4 px-6 text-right">
                <button 
                  onClick={() => user.id && onDelete(user.id)} 
                  className="text-red-500 hover:text-red-700 font-bold text-xs uppercase tracking-widest hover:underline transition-all"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default UserTable;
