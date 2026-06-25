# Quick Start Guide - Student Attendance System

## Installation & Running

```bash
# Install dependencies
pnpm install

# Run dev server
pnpm dev

# Open browser
http://localhost:3000
```

## File Overview

| File | Purpose |
|------|---------|
| `app/page.tsx` | Main app entry point with tab navigation |
| `components/Sidebar.tsx` | Left navigation sidebar |
| `components/Dashboard.tsx` | Dashboard home page with stats |
| `components/AttendanceMarker.tsx` | Mark attendance interface |
| `components/AttendanceReport.tsx` | View attendance reports |
| `components/StatCard.tsx` | Reusable stat display card |
| `components/ClassList.tsx` | Class overview table |
| `components/StudentAttendanceCard.tsx` | Student attendance card |

## Key Features

### 1️⃣ Dashboard
- View overall attendance statistics
- See class-wise breakdown
- Quick overview of all metrics

### 2️⃣ Mark Attendance
- Select a class
- Search for students
- Click Present/Absent buttons
- Submit attendance

### 3️⃣ Reports
- Filter by month and class
- View detailed attendance records
- See attendance percentages with color coding
- Export data option

## Navigation

```
Sidebar Menu:
├── Dashboard (home icon)
├── Mark Attendance (check icon)
└── Reports (file icon)
```

## Sample Student Data

```javascript
{
  id: 1,
  name: "Aarav Singh",
  rollNo: 1,
  email: "aarav@school.com",
  class: "10-A"
}
```

## Color Coding

| Color | Meaning |
|-------|---------|
| 🟢 Green | Present / High Attendance (95%+) |
| 🔴 Red | Absent / Low Attendance (<75%) |
| 🔵 Blue | Statistics / Good Attendance (85-95%) |
| 🟡 Yellow | Medium Attendance (75-85%) |

## State Management

The app uses React `useState` hook for:
- Current active tab (dashboard/mark/report)
- Attendance status per student
- Selected class
- Search filters

```tsx
const [activeTab, setActiveTab] = useState('dashboard');
const [attendance, setAttendance] = useState({});
```

## Customization Tips

### Change School Name
Edit `Sidebar.tsx` line 32:
```tsx
<h1 className="font-bold text-lg">Your School Name</h1>
```

### Modify Classes
Edit any component and update the classes array:
```tsx
const classes = ['9-A', '9-B', '10-A', ...];
```

### Adjust Mock Data
Find `mockStudents` array in `AttendanceMarker.tsx`:
```tsx
const mockStudents = [
  { id: 1, name: "Your Name", rollNo: 1, email: "..." },
  // Add more students
];
```

### Change Colors
Edit color utility classes (Tailwind):
```tsx
className="bg-green-500"  // Primary color
className="text-red-600"  // Danger color
className="bg-blue-50"    // Secondary background
```

## Production Build

```bash
# Build for production
pnpm build

# Start production server
pnpm start
```

## Responsive Breakpoints

```
Mobile: < 768px
Tablet: 768px - 1024px
Desktop: > 1024px
```

## Features By Component

### Dashboard
- 4 stat cards with icons
- Class overview table
- Attendance percentages
- Real-time counters

### Mark Attendance
- Class selection buttons
- Student search bar
- Live counters (Present/Absent/Not Marked)
- Interactive student cards
- Present/Absent toggle buttons
- Submit & Reset buttons

### Reports
- Month selector dropdown
- Class selector dropdown
- Filter & Export buttons
- Summary stats (4 cards)
- Detailed attendance table
- Color-coded percentages

## Common Tasks

### Add a New Student
Edit `mockStudents` in `AttendanceMarker.tsx`:
```tsx
{
  id: 9,
  name: "New Student",
  rollNo: 9,
  email: "student@school.com"
}
```

### Add a New Class
Update classes array in all relevant components:
```tsx
const classes = ['10-A', '10-B', '11-A', '11-B', '12-A', '12-B']; // New class
```

### Change Attendance Button Colors
Edit `StudentAttendanceCard.tsx`:
```tsx
status === 'present'
  ? 'bg-green-500 text-white'  // Change color here
  : 'bg-red-500 text-white'    // Change color here
```

## API Integration Ready

The structure is designed for easy backend integration:

```tsx
// Current (Mock data)
const mockStudents = [...];

// Future (API)
const [students] = useSWR('/api/students', fetcher);
```

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Performance Notes

- ⚡ Single-page application (no page reloads)
- 📦 Lightweight component structure
- 🎨 Optimized Tailwind CSS
- ♿ Accessible color contrast
- 📱 Mobile-optimized

## Troubleshooting

### Dev server won't start
```bash
# Clear node_modules and reinstall
rm -rf node_modules
pnpm install
pnpm dev
```

### Styles not applying
```bash
# Rebuild Tailwind CSS
pnpm dev --reset
```

### Port 3000 already in use
```bash
# Use different port
pnpm dev -- -p 3001
```

## Next Steps

1. ✅ Run the application
2. ✅ Explore all three pages
3. ✅ Test the attendance marking
4. ✅ Try searching and filtering
5. ✅ Customize with your data
6. ✅ Deploy to Vercel

## Resources

- [React Docs](https://react.dev)
- [Next.js Docs](https://nextjs.org)
- [Tailwind CSS](https://tailwindcss.com)
- [Lucide Icons](https://lucide.dev)

---

**Enjoy your Student Attendance System! 🎓**
