import React from 'react';
import type { UsageRecord } from '../types';

interface UsageTableProps {
  records: UsageRecord[];
  onDelete: (id: string) => void;
}

const UsageTable: React.FC<UsageTableProps> = ({ records, onDelete }) => {
  return (
    <div className="overflow-x-auto rounded-xl">
      <table className="min-w-full divide-y divide-secondary-100">
        <thead>
          <tr className="bg-secondary-50/50">
            <th className="py-4 px-6 text-left text-xs font-bold text-secondary-500 uppercase tracking-wider">User</th>
            <th className="py-4 px-6 text-left text-xs font-bold text-secondary-500 uppercase tracking-wider">Application</th>
            <th className="py-4 px-6 text-left text-xs font-bold text-secondary-500 uppercase tracking-wider">Time</th>
            <th className="py-4 px-6 text-left text-xs font-bold text-secondary-500 uppercase tracking-wider">Period</th>
            <th className="py-4 px-6 text-right text-xs font-bold text-secondary-500 uppercase tracking-wider">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-secondary-50">
          {records.map((record) => (
            <tr key={record.id} className="hover:bg-primary-50/30 transition-colors">
              <td className="py-4 px-6">
                <div className="font-bold text-secondary-900">
                  {record.user ? `${record.user.firstName} ${record.user.lastName}` : record.userId}
                </div>
              </td>
              <td className="py-4 px-6">
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary-100 text-primary-800">
                  {record.applicationId}
                </span>
              </td>
              <td className="py-4 px-6 text-secondary-600 text-sm font-medium">
                {record.days > 0 && `${record.days}d `}{record.hours}h {record.minutes}m
              </td>
              <td className="py-4 px-6">
                <span className={`text-xs font-bold px-2 py-1 rounded ${
                  record.usagePeriod === 'Morning' ? 'bg-emerald-50 text-emerald-700' : 
                  record.usagePeriod === 'Afternoon' ? 'bg-violet-50 text-violet-700' : 
                  'bg-blue-50 text-blue-700'
                }`}>
                  {record.usagePeriod}
                </span>
              </td>
              <td className="py-4 px-6 text-right">
                <button 
                  onClick={() => record.id && onDelete(record.id)} 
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

export default UsageTable;
