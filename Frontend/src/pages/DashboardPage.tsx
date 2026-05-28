import React, { useState, useEffect } from 'react';
import ApplicationChart from '../components/ApplicationChart';
import UsagePeriodChart from '../components/UsagePeriodChart';
import type { UsageRecord } from '../types';
import { getUsageRecords } from '../services/usageService';

const DashboardPage: React.FC = () => {
  const [records, setRecords] = useState<UsageRecord[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRecords = async () => {
      try {
        const response = await getUsageRecords();
        setRecords(response.data);
      } catch (err) {
        console.error('Failed to fetch usage records', err);
      } finally {
        setLoading(false);
      }
    };
    fetchRecords();
  }, []);

  const getTopApplication = () => {
    if (records.length === 0) return null;
    const dataMap = records.reduce((acc, curr) => {
      const totalMinutes = (curr.days * 24 * 60) + (curr.hours * 60) + curr.minutes;
      acc[curr.applicationId] = (acc[curr.applicationId] || 0) + totalMinutes;
      return acc;
    }, {} as Record<string, number>);

    let topApp = '';
    let maxTime = -1;

    for (const [app, time] of Object.entries(dataMap)) {
      if (time > maxTime) {
        maxTime = time;
        topApp = app;
      }
    }

    return { name: topApp, time: maxTime };
  };

  const topApp = getTopApplication();

  if (loading) return <div className="p-8 text-center">Loading dashboard...</div>;

  return (
    <div className="container mx-auto px-6 py-8 animate-fade-in">
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-10 gap-4">
        <div>
          <h1 className="text-3xl font-black text-secondary-900 tracking-tight">Usage Dashboard</h1>
          <p className="text-secondary-500">Real-time insights into your digital habits</p>
        </div>
        <div className="flex gap-2">
          <button className="btn-secondary py-2 text-sm">Export Data</button>
          <button className="btn-primary py-2 text-sm">Refresh Stats</button>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        <div className="stat-card group">
          <div className="flex items-center justify-between">
            <h3 className="text-secondary-500 text-xs font-bold uppercase tracking-wider">Total Records</h3>
            <div className="w-8 h-8 rounded-lg bg-primary-50 text-primary-600 flex items-center justify-center group-hover:scale-110 transition-transform">
              📊
            </div>
          </div>
          <p className="text-4xl font-black text-secondary-900 mt-2">{records.length}</p>
          <span className="text-accent-600 text-xs font-bold mt-1">↑ 12% from last week</span>
        </div>

        <div className="stat-card group">
          <div className="flex items-center justify-between">
            <h3 className="text-secondary-500 text-xs font-bold uppercase tracking-wider">Most Used App</h3>
            <div className="w-8 h-8 rounded-lg bg-violet-50 text-violet-600 flex items-center justify-center group-hover:scale-110 transition-transform">
              🔥
            </div>
          </div>
          <p className="text-4xl font-black text-secondary-900 mt-2 truncate">{topApp ? topApp.name : 'N/A'}</p>
          <span className="text-secondary-400 text-xs font-medium mt-1">Dominating your usage</span>
        </div>

        <div className="stat-card group">
          <div className="flex items-center justify-between">
            <h3 className="text-secondary-500 text-xs font-bold uppercase tracking-wider">Total Time</h3>
            <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center group-hover:scale-110 transition-transform">
              ⏱️
            </div>
          </div>
          <div className="flex items-baseline gap-1 mt-2">
            <p className="text-4xl font-black text-secondary-900">
              {topApp ? (topApp.time / 60).toFixed(1) : 0}
            </p>
            <span className="text-secondary-500 font-bold">hrs</span>
          </div>
          <span className="text-secondary-400 text-xs font-medium mt-1">Across all applications</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="glass-card p-8 hover:border-primary-100 transition-colors">
          <div className="mb-6">
            <h4 className="text-lg font-bold text-secondary-900">App Distribution</h4>
            <p className="text-sm text-secondary-500">Breakdown of time spent per application</p>
          </div>
          <ApplicationChart records={records} />
        </div>
        <div className="glass-card p-8 hover:border-primary-100 transition-colors">
          <div className="mb-6">
            <h4 className="text-lg font-bold text-secondary-900">Usage Over Time</h4>
            <p className="text-sm text-secondary-500">Daily usage patterns and trends</p>
          </div>
          <UsagePeriodChart records={records} />
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
