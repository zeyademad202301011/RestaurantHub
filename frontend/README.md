# JobFinder Frontend

A modern, responsive job search website built with React, TypeScript, and Tailwind CSS. This application connects job seekers with employers through an intuitive interface with features like job browsing, applications, favorites, and messaging.

## 🚀 Features

### For Job Seekers
- **Browse Jobs**: Search and filter job listings by location, salary, and keywords
- **Save Favorites**: Bookmark interesting job opportunities
- **Apply to Jobs**: Submit applications with resume uploads and cover letters
- **Messaging**: Communicate directly with employers
- **Profile Management**: Update personal information and preferences

### For Employers
- **Post Jobs**: Create detailed job listings with requirements and benefits
- **Company Branding**: Upload company logos and images
- **Receive Applications**: Get applications and messages from interested candidates
- **Manage Listings**: Update and manage job postings

### General Features
- **Modern UI/UX**: Clean, intuitive design with Material 3 principles
- **Dark Mode**: Toggle between light and dark themes
- **Responsive Design**: Optimized for desktop, tablet, and mobile devices
- **Real-time Updates**: Live data with React Query
- **Authentication**: Secure user authentication with Sanctum tokens

## 🛠️ Tech Stack

- **Frontend Framework**: React 18 with TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS with custom components
- **State Management**: Zustand
- **Data Fetching**: TanStack React Query + Axios
- **Routing**: React Router v6
- **Icons**: Lucide React
- **Authentication**: Laravel Sanctum

## 📁 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Navbar.tsx      # Navigation bar with auth and theme toggle
│   ├── Footer.tsx      # Site footer
│   ├── JobCard.tsx     # Job listing card component
│   └── ProtectedRoute.tsx # Route protection component
├── pages/              # Page components
│   ├── Home.tsx        # Landing page with hero and features
│   ├── Jobs.tsx        # Job listings with search and filters
│   ├── JobDetail.tsx   # Detailed job view with application form
│   ├── Login.tsx       # User authentication
│   ├── Register.tsx    # User registration
│   ├── Profile.tsx     # User profile management
│   ├── NewJob.tsx      # Job posting form for employers
│   ├── Favorites.tsx   # Saved job listings
│   └── Messages.tsx    # Messaging system
├── stores/             # Zustand state stores
│   ├── authStore.ts    # Authentication state management
│   └── themeStore.ts   # Dark/light theme state
├── lib/                # Utility libraries
│   └── api.ts          # API client configuration
├── types/              # TypeScript type definitions
│   └── index.ts        # Application types and interfaces
├── utils/              # Helper functions
│   └── index.ts        # Common utility functions
├── App.tsx             # Main application component
├── main.tsx            # Application entry point
└── index.css           # Global styles and Tailwind imports
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ and npm
- Backend Laravel API running (see backend setup)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment**
   - Ensure the backend API is running on `http://localhost:8000`
   - The frontend will proxy API requests to the backend

4. **Start development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   Navigate to `http://localhost:3000`

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🔧 Configuration

### API Configuration

The application is configured to proxy API requests to the backend. Update the proxy configuration in `vite.config.ts` if your backend runs on a different port:

```typescript
server: {
  proxy: {
    '/api': {
      target: 'http://localhost:8000', // Change this to your backend URL
      changeOrigin: true,
    },
  },
},
```

### Environment Variables

Create a `.env` file in the frontend directory for any environment-specific configuration:

```env
VITE_API_BASE_URL=http://localhost:8000
VITE_APP_NAME=JobFinder
```

## 🎨 Customization

### Styling

The application uses Tailwind CSS with custom component classes. You can customize:

- **Colors**: Update the color palette in `tailwind.config.js`
- **Components**: Modify the custom component classes in `src/index.css`
- **Animations**: Add custom animations in the Tailwind config

### Components

All components are built with reusability in mind. You can:

- Modify existing components in the `components/` directory
- Add new components following the established patterns
- Update the design system in the utility classes

## 📱 Responsive Design

The application is fully responsive with breakpoints:

- **Mobile**: `< 768px` - Single column layout, mobile-optimized navigation
- **Tablet**: `768px - 1024px` - Two-column layouts, optimized spacing
- **Desktop**: `> 1024px` - Full three-column layouts, hover effects

## 🔐 Authentication

The application uses Laravel Sanctum for authentication:

- **Token Storage**: JWT tokens stored in localStorage
- **Auto-refresh**: Automatic token refresh on API calls
- **Protected Routes**: Route protection for authenticated users
- **Role-based Access**: Different features for job seekers vs employers

## 📊 State Management

### Zustand Stores

- **Auth Store**: User authentication state, profile data
- **Theme Store**: Dark/light mode preferences

### React Query

- **Data Fetching**: Server state management
- **Caching**: Automatic caching and background updates
- **Optimistic Updates**: Immediate UI feedback for mutations

## 🚀 Deployment

### Build for Production

```bash
npm run build
```

The build output will be in the `dist/` directory.

### Deployment Options

- **Static Hosting**: Deploy the `dist/` folder to services like Netlify, Vercel, or AWS S3
- **Docker**: Use the provided Dockerfile for containerized deployment
- **Traditional Hosting**: Upload files to your web server

### Environment Configuration

Ensure your production environment has:

- Correct API endpoint URLs
- HTTPS enabled for security
- Proper CORS configuration on the backend

## 🧪 Testing

### Running Tests

```bash
npm test
```

### Test Structure

- **Unit Tests**: Component and utility function tests
- **Integration Tests**: API integration and user flow tests
- **E2E Tests**: End-to-end user experience tests

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Code Style

- Use TypeScript for all new code
- Follow the existing component patterns
- Use Tailwind CSS for styling
- Write meaningful commit messages

## 📄 License

This project is licensed under the ISC License - see the LICENSE file for details.

## 🆘 Support

If you encounter any issues:

1. Check the [Issues](../../issues) page for existing solutions
2. Create a new issue with detailed information
3. Check the backend API is running and accessible
4. Verify your browser console for any JavaScript errors

## 🔮 Roadmap

- [ ] Advanced job search filters
- [ ] Job application tracking
- [ ] Company profiles and reviews
- [ ] Email notifications
- [ ] Mobile app (React Native)
- [ ] AI-powered job matching
- [ ] Video interviews integration
- [ ] Analytics dashboard for employers

---

Built with ❤️ using modern web technologies

