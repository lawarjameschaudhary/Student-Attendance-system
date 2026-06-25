# Visual Guide - Student Attendance System

## User Interface Overview

### 1. SIDEBAR NAVIGATION

```
┌─────────────────┐
│    SA           │
│ Student         │
│ Attendance      │
├─────────────────┤
│ 📊 Dashboard    │ ← Active
├─────────────────┤
│ ✅ Mark         │
│    Attendance   │
├─────────────────┤
│ 📈 Reports      │
├─────────────────┤
│                 │
│                 │
├─────────────────┤
│ 🚪 Logout       │ ← Bottom
└─────────────────┘
```

### 2. DASHBOARD PAGE

```
┌──────────────────────────────────────────────────────────────┐
│ Dashboard                                                     │
│ Welcome back! Here's your attendance overview.               │
├──────────────────────────────────────────────────────────────┤
│ ┌──────────────┐ ┌──────────────┐ ┌──────────────┐ ┌────────┐
│ │     👥       │ │     ✅       │ │     ❌       │ │   📈   │
│ │ Total        │ │ Present      │ │ Absent       │ │Attendance
│ │ Students     │ │ Today        │ │ Today        │ │ Rate
│ │     145      │ │     128      │ │     17       │ │ 88.3%
│ └──────────────┘ └──────────────┘ └──────────────┘ └────────┘
├──────────────────────────────────────────────────────────────┤
│ CLASS OVERVIEW                                                │
├──────────────────────────────────────────────────────────────┤
│ Class   │ Total │ Present │ Attendance % │ Action   │
├─────────┼───────┼─────────┼──────────────┼──────────┤
│ 10-A    │  45   │   43    │ ████████░ 95.6%│ View ➜  │
│ 10-B    │  42   │   38    │ ████████░ 90.5%│ View ➜  │
│ 11-A    │  38   │   33    │ ███████░░ 86.8%│ View ➜  │
│ 11-B    │  40   │   36    │ ████████░ 90.0%│ View ➜  │
│ 12-A    │  35   │   32    │ ████████░ 91.4%│ View ➜  │
└──────────────────────────────────────────────────────────────┘
```

### 3. MARK ATTENDANCE PAGE

```
┌──────────────────────────────────────────────────────────────┐
│ Mark Attendance                                               │
│ Select a class and mark student attendance for today.        │
├──────────────────────────────────────────────────────────────┤
│ Select Class:                                                 │
│ ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌────────┐
│ │ 10-A     │ │ 10-B     │ │ 11-A     │ │ 11-B     │ │ 12-A   │
│ └──────────┘ └──────────┘ └──────────┘ └──────────┘ └────────┘
├──────────────────────────────────────────────────────────────┤
│ Present: 0        │ Absent: 0         │ Not Marked: 8        │
├──────────────────────────────────────────────────────────────┤
│ 🔍 Search student by name...                                 │
├──────────────────────────────────────────────────────────────┤
│ STUDENT CARDS (Grid View):                                   │
│                                                               │
│ ┌─────────────────────┐  ┌─────────────────────┐             │
│ │ Aarav Singh         │  │ Bhavna Sharma       │             │
│ │ Roll No: 1          │  │ Roll No: 2          │             │
│ ├─────────────────────┤  ├─────────────────────┤             │
│ │ ✓ Present │ ✕ Absent│  │ ✓ Present │ ✕ Absent│             │
│ └─────────────────────┘  └─────────────────────┘             │
│                                                               │
│ ┌─────────────────────┐  ┌─────────────────────┐             │
│ │ Chirag Patel        │  │ Diana Roy           │             │
│ │ Roll No: 3          │  │ Roll No: 4          │             │
│ ├─────────────────────┤  ├─────────────────────┤             │
│ │ ✓ Present │ ✕ Absent│  │ ✓ Present │ ✕ Absent│             │
│ └─────────────────────┘  └─────────────────────┘             │
│                                                               │
│ ... (more students)                                           │
├──────────────────────────────────────────────────────────────┤
│ ┌─────────────────────┐  ┌─────────────────────┐             │
│ │ ✓ Submit Attendance │  │   Reset             │             │
│ └─────────────────────┘  └─────────────────────┘             │
└──────────────────────────────────────────────────────────────┘
```

#### Student Card States:

```
DEFAULT STATE:
┌────────────────────┐
│ Student Name       │
│ Roll No: X         │
├────────────────────┤
│ ✓ Present │✕ Absent│
└────────────────────┘

MARKED PRESENT:
┌────────────────────────┐
│ Student Name (GREEN)   │
│ Roll No: X             │
├────────────────────────┤
│ ✓ Present │ Absent     │ ← Green highlight
└────────────────────────┘

MARKED ABSENT:
┌────────────────────────┐
│ Student Name (RED)     │
│ Roll No: X             │
├────────────────────────┤
│ Present  │ ✕ Absent    │ ← Red highlight
└────────────────────────┘
```

### 4. ATTENDANCE REPORT PAGE

```
┌──────────────────────────────────────────────────────────────┐
│ Attendance Report                                             │
│ Generate and analyze attendance records.                     │
├──────────────────────────────────────────────────────────────┤
│ Select Month: ┌──────────┐  Select Class: ┌──────────┐       │
│              │ June   ▼ │                 │  All   ▼ │       │
│              └──────────┘                 └──────────┘       │
│              ┌──────────┐  ┌──────────┐                       │
│              │ 🔍 Filter│  │ ⬇️ Export│                       │
│              └──────────┘  └──────────┘                       │
├──────────────────────────────────────────────────────────────┤
│ ┌──────────────┐ ┌──────────────┐ ┌──────────────┐ ┌────────┐
│ │     📅       │ │     ✅       │ │     🟢       │ │   🔴   │
│ │ Total        │ │ Avg.         │ │ High         │ │ Low
│ │ Records      │ │ Present      │ │ Attendance   │ │Attendance
│ │     156      │ │     92.3%    │ │      34      │ │   2
│ └──────────────┘ └──────────────┘ └──────────────┘ └────────┘
├──────────────────────────────────────────────────────────────┤
│ ATTENDANCE REPORT - June                                      │
├──────────────────────────────────────────────────────────────┤
│ Name      │ Roll│ Class│ Days│Present│Absent│Percentage│     │
├───────────┼─────┼──────┼─────┼───────┼──────┼───────────┤     │
│ Aarav S.  │  1  │ 10-A │ 26  │  24   │  2   │  92.3%   │     │
│ Bhavna S. │  2  │ 10-A │ 26  │  25   │  1   │  96.2%   │ 🟢  │
│ Chirag P. │  3  │ 10-B │ 26  │  22   │  4   │  84.6%   │ 🟡  │
│ Diana R.  │  4  │ 10-A │ 26  │  24   │  2   │  92.3%   │     │
│ Esha V.   │  5  │ 11-A │ 26  │  26   │  0   │ 100.0%   │ 🟢  │
│ Faisal A. │  6  │ 11-B │ 26  │  23   │  3   │  88.5%   │ 🔵  │
└──────────────────────────────────────────────────────────────┘
```

#### Percentage Color Coding:

```
100%    - 95% = 🟢 GREEN  (Excellent)
 95% -  85% = 🔵 BLUE    (Good)
 85% -  75% = 🟡 YELLOW  (Warning)
Below 75% = 🔴 RED     (Critical)
```

## Component Interaction Flow

```
                    USER OPENS APP
                         │
                         ▼
                    ┌─────────────┐
                    │    Page     │
                    │ (page.tsx)  │
                    └──────┬──────┘
                           │
            ┌──────────────┼──────────────┐
            │              │              │
            ▼              ▼              ▼
        ┌────────┐   ┌──────────┐   ┌──────────┐
        │Sidebar │   │Dashboard │   │Attendance│
        │        │   │          │   │Marker    │
        └────────┘   └──────────┘   └──────────┘
            │              │              │
            │              │              │
        NAV ITEMS      StatCard x4    Class Selector
        (active)       ClassList       Search Bar
                                      StudentCards x8
                                      Counters
                                      
        Click Dashboard ──────────────────┐
                                         │
                                    Dashboard Active
                                         │
                    StatCard    StatCard    StatCard    StatCard
                    (Users)     (Present)   (Absent)    (Rate%)
                         │
                    ClassList Table
```

## Color Palette

```
PRIMARY (Active/Important):
  Background: #1a1a1a (Dark Gray/Black)
  Text: #ffffff (White)

SECONDARY (Background):
  #f5f5f5 (Light Gray)

SUCCESS (Present/High):
  #22c55e (Green)
  Background: #dcfce7

DANGER (Absent/Low):
  #ef4444 (Red)
  Background: #fee2e2

INFO (Statistics):
  #3b82f6 (Blue)
  Background: #eff6ff

WARNING (Medium):
  #eab308 (Yellow)
  Background: #fef3c7

ACCENT (Highlight):
  #a855f7 (Purple)
  Background: #f3e8ff
```

## Responsive Layout Breakdown

### Mobile (< 768px)

```
┌────────────────────┐
│       HEADER       │
├────────────────────┤
│                    │
│   CONTENT STACK    │
│   (Single Column)  │
│                    │
├────────────────────┤
│   SIDEBAR / MENU   │
└────────────────────┘

• Sidebar collapses to hamburger menu
• Stats cards stack vertically
• Table converts to card view
• Full-width inputs
```

### Tablet (768px - 1024px)

```
┌─────────────────────────────────────┐
│ SIDEBAR │        CONTENT            │
│    │    │    (2-Column Grid)        │
│    │    │                           │
│    │    │ ┌──────┐ ┌──────┐        │
│    │    │ │Stat1 │ │Stat2 │        │
│    │    │ └──────┘ └──────┘        │
│    │    │ ┌──────┐ ┌──────┐        │
│    │    │ │Stat3 │ │Stat4 │        │
│    │    │ └──────┘ └──────┘        │
└─────────────────────────────────────┘

• Sidebar visible
• 2-column stat cards
• Optimized spacing
```

### Desktop (> 1024px)

```
┌──────┬──────────────────────────────────────┐
│ SIDE │           CONTENT                    │
│ BAR  │    (4-Column Grid + Table)           │
│      │                                      │
│      │ ┌────┐ ┌────┐ ┌────┐ ┌────┐        │
│      │ │Stat│ │Stat│ │Stat│ │Stat│        │
│      │ └────┘ └────┘ └────┘ └────┘        │
│      │                                      │
│      │ ┌──────────────────────────────┐    │
│      │ │     CLASS OVERVIEW TABLE     │    │
│      │ │ (Full Width)                 │    │
│      │ └──────────────────────────────┘    │
└──────┴──────────────────────────────────────┘

• Full sidebar
• 4-column layout
• Wide tables
• All features visible
```

## Data Flow Diagram

```
┌─────────────────────────────────────────────────────────┐
│             COMPONENT STATE MANAGEMENT                  │
└─────────────────────────────────────────────────────────┘

Page Component
    │
    ├─► activeTab: 'dashboard' | 'mark' | 'report'
    │
    ├─► Dashboard (if activeTab === 'dashboard')
    │   └─► StatCard (Props: title, value, icon, colors)
    │   └─► ClassList (Maps mockClasses array)
    │
    ├─► AttendanceMarker (if activeTab === 'mark')
    │   ├─► selectedClass: string
    │   ├─► searchTerm: string
    │   ├─► attendance: Record<number, 'present'|'absent'|null>
    │   └─► StudentAttendanceCard (Props: student, status, onToggle)
    │
    └─► AttendanceReport (if activeTab === 'report')
        ├─► selectedMonth: string
        ├─► selectedClass: string
        └─► reportData: Array of attendance records
```

## Sample Data Structure

```
Class:
{
  id: 1,
  name: 'Class 10-A',
  students: 45,
  present: 43,
  percentage: 95.6
}

Student:
{
  id: 1,
  name: 'Aarav Singh',
  rollNo: 1,
  email: 'aarav@school.com'
}

AttendanceRecord:
{
  id: 1,
  name: 'Aarav Singh',
  rollNo: 1,
  class: '10-A',
  totalDays: 26,
  present: 24,
  absent: 2,
  percentage: 92.3
}

StudentAttendanceStatus:
{
  1: 'present',
  2: 'absent',
  3: null,
  // ... more students
}
```

## User Workflows

### Workflow 1: Check Dashboard

```
1. User Opens App
2. Default View = Dashboard
3. See Total Students Counter
4. See Attendance Statistics
5. See Class Overview Table
6. Click "View" to drill down (optional)
```

### Workflow 2: Mark Today's Attendance

```
1. Click "Mark Attendance" in Sidebar
2. See Class Selection Buttons
3. Click Class (e.g., "10-A")
4. See Student Cards
5. (Optional) Search for student
6. For each student:
   - Click "Present" or "Absent"
   - Card highlights in green/red
7. View counters update:
   - Present: +1
   - Absent: +1
   - Not Marked: -1
8. Click "Submit Attendance"
9. Confirmation (in real app with backend)
```

### Workflow 3: View Attendance Reports

```
1. Click "Reports" in Sidebar
2. See Report Filters:
   - Month Dropdown (default: June)
   - Class Dropdown (default: All)
3. Click "Filter" button
4. See Summary Statistics:
   - Total Records
   - Average Present %
   - High Attendance Count
   - Low Attendance Count
5. View Detailed Table:
   - Student names with attendance %
   - Color-coded percentages
6. (Optional) Click "Export" to download
```

## Interactive Elements

### Buttons

```
PRIMARY BUTTON (Active/Important):
┌──────────────┐
│ Submit       │  Dark background, light text
│ Attendance   │  Hover: Darker shade
└──────────────┘

SECONDARY BUTTON (Alternative action):
┌──────────────┐
│ Reset        │  Light background, dark text
│              │  Hover: Darker shade
└──────────────┘

DANGER BUTTON (Logout):
┌──────────────┐
│ 🚪 Logout    │  Red text
│              │  Hover: Light red background
└──────────────┘
```

### Form Inputs

```
SEARCH BAR:
┌─────────────────────────────────┐
│ 🔍 Search student by name...   │  
└─────────────────────────────────┘

DROPDOWN:
┌──────────────┐
│ June    ▼    │  Click to expand
└──────────────┘
Options appear below

TOGGLE BUTTONS (Present/Absent):
Without Selection:
┌─────────────┬─────────────┐
│ ✓ Present   │ ✕ Absent    │  Gray background
└─────────────┴─────────────┘

After Selecting Present:
┌─────────────┬─────────────┐
│✓ Present    │  Absent     │  Green highlight
└─────────────┴─────────────┘
```

## Typography

```
Headings:
H1 (Page Title): 1.875rem (30px), Bold
H2 (Section): 1.125rem (18px), Bold
H3 (Subsection): 1rem (16px), Bold

Body Text:
Regular: 1rem (16px), Normal weight
Small: 0.875rem (14px), Normal weight
Muted: 0.875rem (14px), Gray color

Buttons: 1rem (16px), Medium weight
Labels: 0.875rem (14px), Medium weight
```

---

**This visual guide helps understand the UI/UX of the Student Attendance System!**
