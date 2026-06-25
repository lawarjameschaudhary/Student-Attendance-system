'use client';

import { useState } from 'react';
import { Download, Filter, TrendingUp, Calendar } from 'lucide-react';

export default function AttendanceReport() {
  const [selectedMonth, setSelectedMonth] = useState('June');
  const [selectedClass, setSelectedClass] = useState('All');

  const months = ['January', 'February', 'March', 'April', 'May', 'June'];
  const classes = ['All', '10-A', '10-B', '11-A', '11-B', '12-A'];

  const reportData = [
    {
      id: 1,
      name: 'Aarav Singh',
      rollNo: 1,
      class: '10-A',
      totalDays: 26,
      present: 24,
      absent: 2,
      percentage: 92.3,
    },
    {
      id: 2,
      name: 'Bhavna Sharma',
      rollNo: 2,
      class: '10-A',
      totalDays: 26,
      present: 25,
      absent: 1,
      percentage: 96.2,
    },
    {
      id: 3,
      name: 'Chirag Patel',
      rollNo: 3,
      class: '10-B',
      totalDays: 26,
      present: 22,
      absent: 4,
      percentage: 84.6,
    },
    {
      id: 4,
      name: 'Diana Roy',
      rollNo: 4,
      class: '10-A',
      totalDays: 26,
      present: 24,
      absent: 2,
      percentage: 92.3,
    },
    {
      id: 5,
      name: 'Esha Verma',
      rollNo: 5,
      class: '11-A',
      totalDays: 26,
      present: 26,
      absent: 0,
      percentage: 100.0,
    },
    {
      id: 6,
      name: 'Faisal Ahmed',
      rollNo: 6,
      class: '11-B',
      totalDays: 26,
      present: 23,
      absent: 3,
      percentage: 88.5,
    },
  ];

  const getAttendanceColor = (percentage: number) => {
    if (percentage >= 95) return 'text-green-600 bg-green-50';
    if (percentage >= 85) return 'text-blue-600 bg-blue-50';
    if (percentage >= 75) return 'text-yellow-600 bg-yellow-50';
    return 'text-red-600 bg-red-50';
  };

  return (
    <div className="p-8">
      {/* Header */}
      <div className="mb-8">
        <h2 className="text-3xl font-bold mb-2">Attendance Report</h2>
        <p className="text-muted-foreground">Generate and analyze attendance records.</p>
      </div>

      {/* Filters */}
      <div className="bg-card rounded-xl p-6 border border-border mb-6">
        <div className="flex flex-col md:flex-row gap-4 md:items-end">
          <div className="flex-1">
            <label className="block text-sm font-medium mb-2">Select Month</label>
            <select
              value={selectedMonth}
              onChange={(e) => setSelectedMonth(e.target.value)}
              className="w-full px-4 py-2 rounded-lg bg-secondary border border-border focus:outline-none focus:ring-2 focus:ring-primary"
            >
              {months.map((month) => (
                <option key={month} value={month}>
                  {month}
                </option>
              ))}
            </select>
          </div>

          <div className="flex-1">
            <label className="block text-sm font-medium mb-2">Select Class</label>
            <select
              value={selectedClass}
              onChange={(e) => setSelectedClass(e.target.value)}
              className="w-full px-4 py-2 rounded-lg bg-secondary border border-border focus:outline-none focus:ring-2 focus:ring-primary"
            >
              {classes.map((cls) => (
                <option key={cls} value={cls}>
                  {cls}
                </option>
              ))}
            </select>
          </div>

          <div className="flex gap-2">
            <button className="flex items-center gap-2 px-4 py-2 bg-secondary hover:bg-secondary/80 rounded-lg transition-colors">
              <Filter size={18} />
              Filter
            </button>
            <button className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground hover:bg-primary/90 rounded-lg transition-colors">
              <Download size={18} />
              Export
            </button>
          </div>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm text-blue-600 font-medium">Total Records</p>
            <Calendar size={20} className="text-blue-600" />
          </div>
          <p className="text-2xl font-bold text-blue-700">156</p>
        </div>

        <div className="bg-green-50 rounded-lg p-4 border border-green-200">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm text-green-600 font-medium">Avg. Present</p>
            <TrendingUp size={20} className="text-green-600" />
          </div>
          <p className="text-2xl font-bold text-green-700">92.3%</p>
        </div>

        <div className="bg-purple-50 rounded-lg p-4 border border-purple-200">
          <p className="text-sm text-purple-600 font-medium mb-2">High Attendance</p>
          <p className="text-2xl font-bold text-purple-700">34</p>
        </div>

        <div className="bg-red-50 rounded-lg p-4 border border-red-200">
          <p className="text-sm text-red-600 font-medium mb-2">Low Attendance</p>
          <p className="text-2xl font-bold text-red-700">2</p>
        </div>
      </div>

      {/* Report Table */}
      <div className="bg-card rounded-xl shadow-sm border border-border overflow-hidden">
        <div className="p-6 border-b border-border">
          <h3 className="text-lg font-bold">
            Attendance Report - {selectedMonth} {selectedClass !== 'All' ? `- Class ${selectedClass}` : ''}
          </h3>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-secondary border-b border-border">
              <tr>
                <th className="px-6 py-3 text-left text-sm font-semibold">Name</th>
                <th className="px-6 py-3 text-left text-sm font-semibold">Roll No</th>
                <th className="px-6 py-3 text-left text-sm font-semibold">Class</th>
                <th className="px-6 py-3 text-left text-sm font-semibold">Total Days</th>
                <th className="px-6 py-3 text-left text-sm font-semibold">Present</th>
                <th className="px-6 py-3 text-left text-sm font-semibold">Absent</th>
                <th className="px-6 py-3 text-left text-sm font-semibold">Percentage</th>
              </tr>
            </thead>
            <tbody>
              {reportData.map((record) => (
                <tr
                  key={record.id}
                  className="border-b border-border hover:bg-secondary/50 transition-colors"
                >
                  <td className="px-6 py-4 font-medium">{record.name}</td>
                  <td className="px-6 py-4 text-muted-foreground">{record.rollNo}</td>
                  <td className="px-6 py-4 text-muted-foreground">{record.class}</td>
                  <td className="px-6 py-4">{record.totalDays}</td>
                  <td className="px-6 py-4">
                    <span className="px-3 py-1 bg-green-50 text-green-700 rounded-full text-sm font-medium">
                      {record.present}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="px-3 py-1 bg-red-50 text-red-700 rounded-full text-sm font-medium">
                      {record.absent}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${getAttendanceColor(record.percentage)}`}>
                      {record.percentage.toFixed(1)}%
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
