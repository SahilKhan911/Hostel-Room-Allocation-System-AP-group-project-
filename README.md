# Hostel & Room Allotment System

A modern, clean, and minimal hostel management system built with Next.js 14, TypeScript, and TailwindCSS, following Google Material 3 design principles.

## 🎨 Design Philosophy

- **Clean & Minimal**: Google Material 3 inspired design
- **No AI Vibes**: Simple, production-ready interface without gradients or neon colors
- **Whitespace-First**: Generous spacing for better readability
- **Consistent**: Unified design system across all pages

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: TailwindCSS
- **Components**: shadcn/ui
- **Icons**: Lucide React
- **Charts**: Recharts

## 📁 Project Structure

```
hostel-system/
├── app/
│   ├── (auth)/
│   │   └── login/page.tsx           # Login page
│   ├── student/
│   │   ├── dashboard/page.tsx       # Student dashboard
│   │   ├── application/page.tsx     # Multi-step application form
│   │   ├── room-status/page.tsx     # Room allocation details
│   │   ├── documents/page.tsx       # Document management
│   │   └── payments/page.tsx        # Payment tracking
│   ├── admin/
│   │   ├── dashboard/page.tsx       # Admin dashboard with charts
│   │   ├── applications/page.tsx    # Application review
│   │   ├── rooms/page.tsx           # Room management grid
│   │   ├── allotments/page.tsx      # Allotment table
│   │   ├── vacate/page.tsx          # Vacate requests
│   │   └── reports/page.tsx         # Reports & analytics
│   ├── layout.tsx                   # Root layout
│   ├── page.tsx                     # Home (redirects to login)
│   └── globals.css                  # Global styles & design tokens
├── components/
│   ├── layout/
│   │   ├── Sidebar.tsx              # Navigation sidebar
│   │   └── Topbar.tsx               # Top navigation bar
│   └── ui/
│       ├── StatCard.tsx             # Dashboard stat cards
│       ├── StatusBadge.tsx          # Status indicators
│       └── [shadcn components]      # Button, Card, Input, etc.
└── lib/
    └── utils.ts                     # Utility functions
```

## 🎨 Design System

### Colors

```css
Primary: #1A73E8 (Google Blue)
Primary Hover: #155FC7
Background: #F6F7F9
Card/Surface: #FFFFFF
Border: #E6E8EC
Text Primary: #202124
Text Secondary: #5F6368
Success: #188038
Warning: #F9AB00
Error: #D93025
```

### Typography

- **Font Family**: Inter, Roboto
- **Headings**: 32px / 24px / 20px
- **Body**: 16px / 14px
- **Weight**: Medium (500) for headings

### Spacing & Borders

- **Border Radius**: 4px / 8px / 12px / 16px
- **Shadows**: Minimal, light elevation
- **Spacing**: Generous whitespace throughout

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
cd hostel-system
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## 📱 Features

### Student Portal

- **Dashboard**: Application status, progress tracking, quick actions
- **Application Form**: Multi-step form with progress indicator
  - Personal Information
  - Academic Details
  - Room Preferences (selectable cards)
  - Document Upload
- **Room Status**: View allocated room, facilities, roommates
- **Documents**: Upload and manage required documents
- **Payments**: Track payment status

### Admin Portal

- **Dashboard**: Statistics with bar/pie charts
  - Total students, rooms occupied, available rooms
  - Pending approvals
  - Occupancy by block
  - Application status distribution
- **Applications**: Review and approve/reject applications
  - Filterable table (All/Pending/Approved/Rejected)
  - Search functionality
  - Detailed view modal
- **Room Management**: Grid view of all rooms
  - Availability status
  - Occupancy details
  - Room details modal with occupants
- **Allotments**: Complete allotment table with CSV export
- **Vacate Requests**: Manage room vacate requests
- **Reports**: Analytics and reporting

## 🎯 Key Components

### StatCard
Displays dashboard statistics with icon, value, and optional trend indicator.

### StatusBadge
Color-coded status indicators (Success/Pending/Error/Info/Warning).

### Sidebar
Responsive navigation with role-based menu items.

### Topbar
Top navigation with logo, notifications, and user menu.

### DataTable
Sortable, searchable tables with pagination support.

## 📱 Responsive Design

- **Desktop**: Full sidebar + topbar layout
- **Tablet**: Collapsible sidebar
- **Mobile**: Bottom navigation, stacked cards

## 🔐 Authentication

Currently uses mock authentication. Login page routes to:
- Student dashboard: Any email without "admin"
- Admin dashboard: Email containing "admin"

## 🎨 Customization

### Updating Colors

Edit `app/globals.css`:

```css
:root {
  --primary: #1A73E8;
  --success: #188038;
  /* ... other colors */
}
```

### Adding New Pages

1. Create page in appropriate directory (`app/student/` or `app/admin/`)
2. Add route to sidebar navigation in `components/layout/Sidebar.tsx`
3. Follow existing page structure for consistency

## 📝 Code Quality

- **TypeScript**: Full type safety
- **ESLint**: Code linting enabled
- **Clean Code**: Reusable components, no inline styles
- **Naming**: Clear, descriptive variable/component names

## 🚀 Deployment

### Build for Production

```bash
npm run build
```

### Start Production Server

```bash
npm start
```

## 📄 License

This project is created for educational purposes.

## 🤝 Contributing

Contributions are welcome! Please follow the existing code style and design patterns.

---

Built with ❤️ using Next.js, TypeScript, and TailwindCSS
