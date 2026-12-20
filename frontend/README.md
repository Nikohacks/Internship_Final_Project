# Sentinel SOC Dashboard

A modern Security Operations Center (SOC) dashboard built with React, TypeScript, and Tailwind CSS.

## Features

- 🎨 **Modern UI** - Beautiful, responsive interface with smooth animations
- 🌓 **Dark Mode** - Full dark mode support with theme persistence
- 🔐 **Authentication** - Secure sign-in with role-based access control
- 📊 **Real-time Monitoring** - Live security alerts and system metrics
- 📈 **Analytics** - Comprehensive data visualization with charts
- 🔍 **Advanced Filtering** - Search and filter alerts by severity, status, and more
- 👥 **Admin Panel** - User management and system administration (Admin only)
- 📱 **Responsive Design** - Works seamlessly on desktop, tablet, and mobile

## Demo Credentials

### Admin Account
- **Username:** `admin`
- **Password:** `admin123`
- **Access:** Full dashboard + Admin panel

### User Account
- **Username:** `user`
- **Password:** `user123`
- **Access:** Dashboard only

## Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

The application will be available at `http://localhost:5173`

## Project Structure

```
frontend/
├── src/
│   ├── components/        # Reusable UI components
│   │   ├── cards/        # Card components (StatsCard, AlertCard)
│   │   ├── layout/       # Layout components (Header, Sidebar)
│   │   └── views/        # Main view components
│   ├── context/          # React contexts (Theme, Auth)
│   ├── lib/              # Utility functions and API clients
│   ├── pages/            # Full page components
│   ├── types/            # TypeScript type definitions
│   ├── App.tsx           # Main application component
│   ├── main.tsx          # Application entry point
│   └── index.css         # Global styles
├── public/               # Static assets
├── index.html            # HTML template
├── package.json          # Dependencies and scripts
├── tsconfig.json         # TypeScript configuration
├── vite.config.ts        # Vite configuration
└── tailwind.config.js    # Tailwind CSS configuration
```

## Technology Stack

- **React 19** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **Tailwind CSS 4** - Utility-first CSS framework
- **Framer Motion** - Animation library
- **Recharts** - Chart library
- **Lucide React** - Icon library
- **date-fns** - Date utility library

## Pages

### 1. Hero Page
Landing page with feature highlights and call-to-action buttons.

### 2. About Page
Information about the platform, mission, journey, and technology stack.

### 3. Sign In Page
Authentication page with demo credentials displayed for easy testing.

### 4. Dashboard
Main application interface with four views:
- **Overview** - Key metrics and recent alerts
- **Alerts** - Detailed alert management with filtering
- **Logs** - System logs with time-series data
- **Analytics** - Data visualization and insights

### 5. Admin Panel (Admin only)
System administration interface with:
- User management
- System resource monitoring
- Configuration management
- Activity logs

## API Integration

The frontend expects a backend API at `http://127.0.0.1:8000` with the following endpoints:

- `GET /api/alerts` - Fetch alerts
- `GET /api/alerts/stats` - Get alert statistics
- `PATCH /api/alerts/:id/status` - Update alert status
- `GET /api/logs/timeseries` - Fetch log timeseries data

## Dark Mode

Dark mode is automatically applied based on system preferences. Users can toggle between light and dark themes using the theme button in the header. The preference is saved to localStorage.

## Authentication Flow

1. User lands on Hero page
2. Clicks "Get Started" or "Sign In"
3. Enters credentials on Sign In page
4. Upon successful authentication, redirected to Dashboard
5. User information displayed in header
6. Logout button clears session and returns to Hero page

## Admin Features

When logged in as an admin user, an additional Shield icon appears in the header. Clicking it opens the Admin Panel with:

- **Overview Tab** - System statistics, resource usage, and logs
- **Users Tab** - User management with add/remove capabilities
- **System Tab** - System configuration and monitoring

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

© 2026 Sentinel SOC. All rights reserved.

## Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

### Code Style

The project uses:
- ESLint for code linting
- TypeScript for type checking
- Prettier for code formatting (recommended)

## Troubleshooting

### Port already in use
If port 5173 is already in use, Vite will automatically use the next available port.

### API connection errors
Ensure the backend API is running at `http://127.0.0.1:8000`. Check the proxy configuration in `vite.config.ts`.

### Dark mode not working
Clear localStorage and refresh the page. The theme preference is stored in `sentinel-theme` key.

## Contributing

This is a demo project for internship purposes. For any questions or issues, please contact the development team.
