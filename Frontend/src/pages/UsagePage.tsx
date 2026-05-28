import React, { useState, useEffect } from 'react';
import UsageForm from '../components/UsageForm';
import UsageTable from '../components/UsageTable';

import type { User, UsageRecord, Application } from '../types';

import {
  getUsageRecords,
  createUsageRecord,
  deleteUsageRecord,
  getApplications
} from '../services/usageService';

import { getUsers } from '../services/userService';

const UsagePage: React.FC = () => {

  const [records, setRecords] = useState<UsageRecord[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [applications, setApplications] = useState<Application[]>([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [filterApp, setFilterApp] = useState('');
  const [filterUser, setFilterUser] = useState('');

  const fetchData = async () => {

    try {

      setLoading(true);

      const [usageRes, userRes, appRes] = await Promise.all([
        getUsageRecords(),
        getUsers(),
        getApplications()
      ]);

      setRecords(usageRes.data);
      setUsers(userRes.data);
      setApplications(appRes.data);

      setError(null);

    } catch (err) {

      console.error(err);
      setError('Failed to fetch data');

    } finally {

      setLoading(false);

    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleCreateRecord = async (record: UsageRecord) => {

    try {

      const payload = {
        userId: Number(record.userId),
        applicationId: Number(record.applicationId),
        days: record.days,
        hours: record.hours,
        minutes: record.minutes,
        usagePeriod: record.usagePeriod
      };

      console.log(payload);

      await createUsageRecord(payload as any);

      fetchData();

    } catch (err) {

      console.error(err);
      alert('Error saving record');

    }
  };

  const handleDeleteRecord = async (id: string) => {

    if (window.confirm('Delete this record?')) {

      try {

        await deleteUsageRecord(id);
        fetchData();

      } catch {

        alert('Error deleting record');

      }
    }
  };

  const filteredRecords = records.filter((r) => {

    const matchesApp = filterApp
      ? r.applicationId === filterApp
      : true;

    const matchesUser = filterUser
      ? r.userId === filterUser
      : true;

    return matchesApp && matchesUser;
  });

  return (

    <div className="container mx-auto px-6 py-8 animate-fade-in">

      <div className="mb-10">

        <h1 className="text-3xl font-black text-secondary-900 tracking-tight">
          Application Usage
        </h1>

        <p className="text-secondary-500">
          Track and monitor your screen time
        </p>

      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 items-start">

        <div className="lg:col-span-1 glass-card p-8">

          <h2 className="text-xl font-bold text-secondary-900 mb-6">
            Register Usage
          </h2>

          <UsageForm
            users={users}
            applications={applications}
            onSubmit={handleCreateRecord}
          />

        </div>

        <div className="lg:col-span-2 glass-card p-8">

          <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-8 gap-4">

            <h2 className="text-xl font-bold text-secondary-900">
              Usage History
            </h2>

            <div className="flex flex-wrap gap-2">

              <select
                value={filterApp}
                onChange={(e) => setFilterApp(e.target.value)}
                className="bg-secondary-50 border border-secondary-200 rounded-xl px-3 py-1.5 text-sm font-medium focus:ring-2 focus:ring-primary-500 outline-none transition-all"
              >

                <option value="">
                  All Apps
                </option>

                {applications.map((app) => (

                  <option
                    key={app.id}
                    value={app.id}
                  >
                    {app.name}
                  </option>

                ))}

              </select>

              <select
                value={filterUser}
                onChange={(e) => setFilterUser(e.target.value)}
                className="bg-secondary-50 border border-secondary-200 rounded-xl px-3 py-1.5 text-sm font-medium focus:ring-2 focus:ring-primary-500 outline-none transition-all"
              >

                <option value="">
                  All Users
                </option>

                {users.map((u) => (

                  <option
                    key={u.id}
                    value={u.id}
                  >
                    {u.firstName} {u.lastName}
                  </option>

                ))}

              </select>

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

            <div className="overflow-hidden">

              <UsageTable
                records={filteredRecords}
                onDelete={handleDeleteRecord}
              />

            </div>

          )}

        </div>
      </div>
    </div>
  );
};

export default UsagePage;