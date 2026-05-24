# Development Guidelines for React DevIssues Frontend

This workspace contains a React frontend application with TypeScript, integrated with the DevIssues API backend.

## Folder Structure
- **src/services/** - API integration layer (authService, userService, issueService)
- **src/context/** - React Context for global state (AuthContext)
- **src/pages/** - Page components (Login, Signup, Issues list, Issue detail)
- **src/types/** - TypeScript type definitions
- **src/components/** - Reusable UI components

## Development Commands
- `npm install` - Install dependencies
- `npm run dev` - Start dev server (http://localhost:5173)
- `npm run build` - Build for production
- `npm run type-check` - Check TypeScript types

## Key Features Implemented
- Authentication (signup/login with JWT)
- Protected routes
- Issue CRUD operations
- User management integration
- Automatic token refresh
- Error handling and loading states

## API Configuration
The app connects to `http://localhost:3000/api` by default.
To change, set `REACT_APP_API_URL` in environment variables.

## Common Tasks
- Adding a new page: Create in `src/pages/`, add route to `App.tsx`
- Adding API call: Create service in `src/services/`
- Using auth: Import `useAuth` from context
- Type safety: Add types to `src/types/index.ts`
