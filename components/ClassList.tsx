'use client';

import { ChevronRight } from 'lucide-react';

export default function ClassList() {
  const classes = [
    { id: 1, name: 'Class 10-A', students: 45, present: 43, percentage: 95.6 },
    { id: 2, name: 'Class 10-B', students: 42, present: 38, percentage: 90.5 },
    { id: 3, name: 'Class 11-A', students: 38, present: 33, percentage: 86.8 },
    { id: 4, name: 'Class 11-B', students: 40, present: 36, percentage: 90.0 },
    { id: 5, name: 'Class 12-A', students: 35, present: 32, percentage: 91.4 },
  ];

  return (
    <div className="bg-card rounded-xl shadow-sm border border-border overflow-hidden">
      <div className="p-6 border-b border-border">
        <h3 className="text-lg font-bold">Class Overview</h3>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-secondary border-b border-border">
            <tr>
              <th className="px-6 py-3 text-left text-sm font-semibold">Class Name</th>
              <th className="px-6 py-3 text-left text-sm font-semibold">Total Students</th>
              <th className="px-6 py-3 text-left text-sm font-semibold">Present</th>
              <th className="px-6 py-3 text-left text-sm font-semibold">Attendance %</th>
              <th className="px-6 py-3 text-left text-sm font-semibold">Action</th>
            </tr>
          </thead>
          <tbody>
            {classes.map((classItem, index) => (
              <tr
                key={classItem.id}
                className={`border-b border-border hover:bg-secondary/50 transition-colors ${
                  index % 2 === 0 ? '' : ''
                }`}
              >
                <td className="px-6 py-4 font-medium">{classItem.name}</td>
                <td className="px-6 py-4 text-muted-foreground">{classItem.students}</td>
                <td className="px-6 py-4">
                  <span className="px-3 py-1 bg-green-50 text-green-700 rounded-full text-sm font-medium">
                    {classItem.present}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <div className="w-20 bg-secondary rounded-full h-2">
                      <div
                        className="bg-green-500 h-2 rounded-full"
                        style={{ width: `${classItem.percentage}%` }}
                      ></div>
                    </div>
                    <span className="text-sm font-medium">{classItem.percentage}%</span>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <button className="inline-flex items-center gap-1 text-primary hover:text-primary/80 transition-colors">
                    View <ChevronRight size={16} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
