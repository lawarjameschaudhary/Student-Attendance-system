'use client';

import { useState } from 'react';
import Sidebar from '@/components/Sidebar';
import Dashboard from '@/components/Dashboard';
import AttendanceMarker from '@/components/AttendanceMarker';
import AttendanceReport from '@/components/AttendanceReport';

export default function Page() {
  const [activeTab, setActiveTab] = useState('dashboard');

  return (
    <div className="flex h-screen bg-background text-foreground">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      <main className="flex-1 overflow-auto">
        {activeTab === 'dashboard' && <Dashboard />}
        {activeTab === 'mark' && <AttendanceMarker />}
        {activeTab === 'report' && <AttendanceReport />}
      </main>
    </div>
  );
}
