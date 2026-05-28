import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import type { UsageRecord } from '../types';

interface ApplicationChartProps {
  records: UsageRecord[];
}

const ApplicationChart: React.FC<ApplicationChartProps> = ({ records }) => {
  const dataMap = records.reduce((acc, curr) => {
    const totalMinutes = (curr.days * 24 * 60) + (curr.hours * 60) + curr.minutes;
    acc[curr.applicationId] = (acc[curr.applicationId] || 0) + totalMinutes;
    return acc;
  }, {} as Record<string, number>); 

  const data = Object.keys(dataMap).map(name => ({
    name,
    minutes: dataMap[name],
    hours: parseFloat((dataMap[name] / 60).toFixed(2))
  }));

  return (
    <div className="h-64 w-full">
      <h3 className="text-lg font-bold mb-2 text-center">Usage by Application (Hours)</h3>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Bar dataKey="hours" radius={[10,10,0,0]} fill="#2563eb" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default ApplicationChart;
