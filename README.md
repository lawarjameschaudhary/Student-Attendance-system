# Student Attendance System - Frontend Demo

A modern, interactive student attendance management system built with **React.js** and **TypeScript**. This is a frontend showcase application demonstrating a complete attendance tracking solution with a professional UI.

## 🎯 Features

### 📊 Dashboard
- Overview statistics (Total Students, Present Today, Absent Today, Attendance Rate)
- Real-time class attendance metrics
- Attendance percentage progress bars
- Interactive class overview table

### ✅ Mark Attendance
- Class selection interface
- Live attendance counters (Present, Absent, Not Marked)
- Student search functionality
- Interactive student cards with Present/Absent toggle buttons
- Responsive grid layout
- Submit and Reset buttons

### 📈 Attendance Report
- Monthly attendance reports
- Class-wise filtering
- Student-wise attendance records
- Attendance percentage with color coding:
  - 🟢 95%+ = High attendance
  - 🔵 85-95% = Good attendance  
  - 🟡 75-85% = Medium attendance
  - 🔴 Below 75% = Low attendance
- Export and Filter options
- Summary statistics

### 🎨 UI/UX
- Modern sidebar navigation
- Clean, professional design
- Responsive layout (Mobile, Tablet, Desktop)
- Dark/Light mode support
- Smooth transitions and hover effects
- Color-coded status indicators
- Intuitive button interactions

## 📁 Project Structure

```
project/
├── app/
│   ├── page.tsx              # Main app page (entry point)
│   ├── layout.tsx            # Root layout
│   └── globals.css           # Global styles
├── components/
│   ├── Sidebar.tsx           # Navigation sidebar
│   ├── Dashboard.tsx         # Dashboard page
│   ├── AttendanceMarker.tsx  # Mark attendance page
│   ├── AttendanceReport.tsx  # Reports page
│   ├── StatCard.tsx          # Stats card component
│   ├── ClassList.tsx         # Class overview table
│   └── StudentAttendanceCard.tsx  # Student attendance card
└── public/
    └── fonts, images (optional)
```

## 🚀 Getting Started

### Prerequisites
- Node.js 16+ or higher
- pnpm, npm, or yarn package manager

### Installation

1. **Clone/Download the project**
   ```bash
   git clone <repository-url>
   cd v0-project
   ```

2. **Install dependencies**
   ```bash
   pnpm install
   # or
   npm install
   # or
   yarn install
   ```

3. **Run the development server**
   ```bash
   pnpm dev
   # or
   npm run dev
   # or
   yarn dev
   ```

4. **Open in browser**
   ```
   http://localhost:3000
   ```

## 📝 Component Details

### **Sidebar** (`components/Sidebar.tsx`)
- Navigation menu with Dashboard, Mark Attendance, and Reports
- Responsive sidebar with header logo
- Logout button
- Active state highlighting

### **Dashboard** (`components/Dashboard.tsx`)
- Displays 4 stat cards with key metrics
- Class overview table with attendance percentages
- Real-time data presentation

### **AttendanceMarker** (`components/AttendanceMarker.tsx`)
- Class selection (10-A, 10-B, 11-A, 11-B, 12-A)
- Student list with Present/Absent toggles
- Search bar for student filtering
- Live attendance counting
- Submit and Reset functionality

### **AttendanceReport** (`components/AttendanceReport.tsx`)
- Monthly filtering
- Class-wise filtering
- Detailed attendance table with:
  - Student name and roll number
  - Total days, Present, Absent counts
  - Attendance percentage with color coding
- Summary statistics
- Export and Filter buttons

### **Supporting Components**
- **StatCard**: Reusable statistics display card
- **ClassList**: Table showing class-wise attendance
- **StudentAttendanceCard**: Interactive card for marking attendance

## 🎨 Styling

The project uses **Tailwind CSS** with:
- Responsive design breakpoints (mobile-first)
- Semantic color system
- Custom theme tokens
- Smooth transitions and animations
- Accessibility-first approach

### Color Scheme
- **Primary**: Dark gray/black
- **Success**: Green (for present/high attendance)
- **Danger**: Red (for absent/low attendance)
- **Info**: Blue (for statistics)
- **Secondary**: Light gray backgrounds

## 🔄 State Management

The application uses **React Hooks** for state management:
- `useState` for UI state (active tabs, attendance marks, filters)
- Local state for attendance marking
- Mock data for demonstration purposes

## 📱 Responsive Design

- **Mobile**: Single column layout, stacked navigation
- **Tablet**: 2-column grid, optimized spacing
- **Desktop**: Full 4-column grid, sidebar navigation

## 🎓 Sample Data

The application includes mock data for:
- 5 classes (10-A, 10-B, 11-A, 11-B, 12-A)
- 8+ students per class with details
- Monthly attendance records
- Real-time statistics

## 🔧 Technologies Used

- **Frontend Framework**: React.js 19+
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **UI Icons**: Lucide React
- **State Management**: React Hooks (useState)
- **Runtime**: Next.js 16 (App Router)

## 💡 Features Explained

### Dashboard Statistics
```tsx
- Total Students: 145
- Present Today: 128
- Absent Today: 17
- Attendance Rate: 88.3%
```

### Interactive Attendance Marking
Students are displayed as cards with two buttons:
- ✅ **Present** - Mark student as present
- ❌ **Absent** - Mark student as absent

Active selections are highlighted with color changes.

### Smart Filtering
- Search students by name in real-time
- Filter attendance by class and month
- Color-coded attendance percentages

## 🚀 Deployment

Ready to deploy to:
- **Vercel**: Push to GitHub and connect to Vercel
- **Netlify**: Build command: `npm run build`
- **Any Node.js Host**: Use `next build && next start`

### Build for Production
```bash
pnpm build
pnpm start
```

## 📋 Future Enhancements

Potential features for expansion:
- Backend API integration (Node.js, Python, etc.)
- Database storage (PostgreSQL, MongoDB)
- Authentication system (Login/Signup)
- Real-time notifications
- PDF report generation
- Data export to Excel
- Class/section management
- Student profile pages
- Attendance analytics and charts
- Mobile app (React Native)

## 🎯 Use Cases

- **Schools & Colleges**: Daily attendance tracking
- **Coaching Centers**: Student management
- **Corporate Training**: Employee attendance
- **Educational Institutions**: Automated record keeping
- **HR Systems**: Employee attendance management

## 📄 License

This is a demo/showcase project. Feel free to use and modify for your needs.

## 💬 Notes

- This is a **frontend-only** demonstration
- No backend API is connected (uses mock data)
- All data is stored in component state (resets on refresh)
- Designed for modern browsers (Chrome, Firefox, Safari, Edge)

## 🎓 Learning Resources

- [React Documentation](https://react.dev)
- [Next.js Documentation](https://nextjs.org)
- [Tailwind CSS Documentation](https://tailwindcss.com)
- [TypeScript Documentation](https://www.typescriptlang.org)

---

**Created with ❤️ for educational purposes. Perfect for showcasing React skills!**
