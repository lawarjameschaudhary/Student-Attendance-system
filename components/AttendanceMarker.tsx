'use client';

import { useState } from 'react';
import { Search, Check, X } from 'lucide-react';
import StudentAttendanceCard from './StudentAttendanceCard';

export default function AttendanceMarker() {
  const [selectedClass, setSelectedClass] = useState('10-A');
  const [searchTerm, setSearchTerm] = useState('');
  const [attendance, setAttendance] = useState<Record<number, 'present' | 'absent' | null>>({});

  const classes = ['10-A', '10-B', '11-A', '11-B', '12-A'];

  const mockStudents = [
    { id: 1, name: 'Aarav Singh', rollNo: 1, email: 'aarav@school.com' },
    { id: 2, name: 'Bhavna Sharma', rollNo: 2, email: 'bhavna@school.com' },
    { id: 3, name: 'Chirag Patel', rollNo: 3, email: 'chirag@school.com' },
    { id: 4, name: 'Diana Roy', rollNo: 4, email: 'diana@school.com' },
    { id: 5, name: 'Esha Verma', rollNo: 5, email: 'esha@school.com' },
    { id: 6, name: 'Faisal Ahmed', rollNo: 6, email: 'faisal@school.com' },
    { id: 7, name: 'Gaya Kumar', rollNo: 7, email: 'gaya@school.com' },
    { id: 8, name: 'Harsh Gupta', rollNo: 8, email: 'harsh@school.com' },
  ];

  const filteredStudents = mockStudents.filter((student) =>
    student.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const toggleAttendance = (studentId: number, status: 'present' | 'absent') => {
    setAttendance((prev) => ({
      ...prev,
      [studentId]: prev[studentId] === status ? null : status,
    }));
  };

  const presentCount = Object.values(attendance).filter((v) => v === 'present').length;
  const absentCount = Object.values(attendance).filter((v) => v === 'absent').length;

  return (
    <div className="p-8">
      {/* Header */}
      <div className="mb-8">
        <h2 className="text-3xl font-bold mb-2">Mark Attendance</h2>
        <p className="text-muted-foreground">Select a class and mark student attendance for today.</p>
      </div>

      {/* Class Selection */}
      <div className="mb-6">
        <label className="block text-sm font-medium mb-3">Select Class</label>
        <div className="flex gap-3 flex-wrap">
          {classes.map((cls) => (
            <button
              key={cls}
              onClick={() => setSelectedClass(cls)}
              className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                selectedClass === cls
                  ? 'bg-primary text-primary-foreground shadow-md'
                  : 'bg-secondary hover:bg-secondary/80 text-foreground'
              }`}
            >
              Class {cls}
            </button>
          ))}
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="bg-green-50 rounded-lg p-4 border border-green-200">
          <p className="text-sm text-green-600 font-medium mb-1">Present</p>
          <p className="text-2xl font-bold text-green-700">{presentCount}</p>
        </div>
        <div className="bg-red-50 rounded-lg p-4 border border-red-200">
          <p className="text-sm text-red-600 font-medium mb-1">Absent</p>
          <p className="text-2xl font-bold text-red-700">{absentCount}</p>
        </div>
        <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
          <p className="text-sm text-blue-600 font-medium mb-1">Not Marked</p>
          <p className="text-2xl font-bold text-blue-700">{filteredStudents.length - presentCount - absentCount}</p>
        </div>
      </div>

      {/* Search */}
      <div className="mb-6 relative">
        <Search className="absolute left-3 top-3 text-muted-foreground" size={20} />
        <input
          type="text"
          placeholder="Search student by name..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full pl-10 pr-4 py-2 rounded-lg bg-card border border-border focus:outline-none focus:ring-2 focus:ring-primary"
        />
      </div>

      {/* Student List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
        {filteredStudents.map((student) => (
          <StudentAttendanceCard
            key={student.id}
            student={student}
            status={attendance[student.id] || null}
            onToggle={(status) => toggleAttendance(student.id, status)}
          />
        ))}
      </div>

      {/* Submit Button */}
      <div className="flex gap-3">
        <button className="px-6 py-2 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors">
          Submit Attendance
        </button>
        <button className="px-6 py-2 bg-secondary text-foreground rounded-lg font-medium hover:bg-secondary/80 transition-colors">
          Reset
        </button>
      </div>
    </div>
  );
}
