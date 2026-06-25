'use client';

import { Check, X } from 'lucide-react';

interface Student {
  id: number;
  name: string;
  rollNo: number;
  email: string;
}

interface StudentAttendanceCardProps {
  student: Student;
  status: 'present' | 'absent' | null;
  onToggle: (status: 'present' | 'absent') => void;
}

export default function StudentAttendanceCard({ student, status, onToggle }: StudentAttendanceCardProps) {
  return (
    <div className={`p-4 rounded-lg border-2 transition-all duration-200 ${
      status === 'present'
        ? 'bg-green-50 border-green-300'
        : status === 'absent'
          ? 'bg-red-50 border-red-300'
          : 'bg-card border-border hover:border-primary'
    }`}>
      <div className="flex items-start justify-between mb-3">
        <div>
          <p className="font-semibold">{student.name}</p>
          <p className="text-sm text-muted-foreground">Roll No: {student.rollNo}</p>
        </div>
      </div>

      <div className="flex gap-2">
        <button
          onClick={() => onToggle('present')}
          className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-lg font-medium transition-all duration-200 ${
            status === 'present'
              ? 'bg-green-500 text-white shadow-md'
              : 'bg-secondary text-foreground hover:bg-green-100'
          }`}
        >
          <Check size={18} />
          Present
        </button>
        <button
          onClick={() => onToggle('absent')}
          className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-lg font-medium transition-all duration-200 ${
            status === 'absent'
              ? 'bg-red-500 text-white shadow-md'
              : 'bg-secondary text-foreground hover:bg-red-100'
          }`}
        >
          <X size={18} />
          Absent
        </button>
      </div>
    </div>
  );
}
