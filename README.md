# 🎨 VReal Client - Modern Cloud Storage Frontend

Professional React frontend for VReal cloud storage platform with real-time collaboration, file sharing, and beautiful UI.

[![React](https://img.shields.io/badge/React-19.2-61DAFB?logo=react)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178C6?logo=typescript)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-6.x-646CFF?logo=vite)](https://vitejs.dev/)
[![Tailwind](https://img.shields.io/badge/Tailwind-4.x-38B2AC?logo=tailwind-css)](https://tailwindcss.com/)

---

## ✨ Features

### 🎯 Core Functionality
- **File Management** - Upload, download, rename, delete, duplicate files
- **Folder Hierarchy** - Create nested folder structures
- **Search & Filter** - Debounced search with real-time results
- **File Preview** - Quick file information display
- **Breadcrumb Navigation** - Easy folder traversal

### 🔗 Sharing & Permissions
- **Share with Users** - Invite users by email with granular permissions
- **Public Links** - Generate shareable links for files/folders
- **Permission Levels** - View, Edit, Delete, Share, Manage
- **Permission Management** - Update or revoke access anytime
- **Shared with Me** - View resources shared by others with permission-based actions

### 🎨 User Interface
- **Radix UI Components** - Accessible, customizable UI primitives
- **Responsive Design** - Works on desktop, tablet, and mobile
- **Toast Notifications** - Real-time feedback for all actions
- **Confirmation Dialogs** - Professional confirm dialogs (no native alerts)
- **Loading States** - Skeleton screens and progress indicators
- **Error Handling** - User-friendly error messages

### ⚡ Real-time Features
- **WebSocket Integration** - Live updates for file/folder changes
- **Permission Sync** - Real-time permission updates
- **Cache Invalidation** - Automatic data refresh on changes
- **Collaborative Updates** - See changes from other users instantly

---

## 🏗️ Architecture

### Technology Stack

| Layer | Technology | Purpose |
|-------|-----------|---------|
| **Framework** | React 19 | UI library with concurrent features |
| **Language** | TypeScript 5.7 | Type-safe development |
| **Build Tool** | Vite 6.x | Fast dev server & optimized builds |
| **State Management** | Redux Toolkit | Global state & RTK Query for API |
| **Routing** | React Router v7 | Client-side routing |
| **UI Library** | Radix UI | Accessible component primitives |
| **Styling** | Tailwind CSS 4 | Utility-first CSS framework |
| **Icons** | Lucide React | Beautiful icon library |
| **Real-time** | Socket.io Client | WebSocket communication |
| **Forms** | React Hooks | Controlled components |
| **HTTP** | RTK Query | Data fetching & caching |

### Redux-First Architecture

**All server interactions go through Redux/RTK Query:**

```typescript
// ❌ BAD - Direct API calls
const response = await fetch('/api/files');

// ✅ GOOD - RTK Query hooks
const { data, isLoading } = useGetFilesQuery();
```

**Benefits:**
- ✅ Auto-generated API from OpenAPI specification
- ✅ Type-safe API calls with TypeScript
- ✅ Automatic caching & cache invalidation
- ✅ Optimistic updates support
- ✅ Real-time sync via WebSocket
- ✅ Centralized error handling
- ✅ Request deduplication
- ✅ Retry logic built-in

---

## 📂 Project Structure

```
VReal-client/
├── public/                 # Static assets
├── src/
│   ├── components/
│   │   ├── auth/          # Authentication components
│   │   │   └── ProtectedRoute.tsx
│   │   ├── files/         # File & folder components
│   │   │   ├── FileList.tsx
│   │   │   ├── FolderList.tsx
│   │   │   ├── FilesView.tsx
│   │   │   ├── SharedFileList.tsx
│   │   │   ├── Breadcrumbs.tsx
│   │   │   ├── UploadFileButton.tsx
│   │   │   └── CreateFolderButton.tsx
│   │   ├── layouts/       # App layouts
│   │   │   ├── AuthLayout.tsx
│   │   │   └── DashboardLayout.tsx (with WebSocket)
│   │   ├── permissions/   # Permission management
│   │   │   └── PermissionsList.tsx
│   │   ├── sharing/       # Sharing dialogs
│   │   │   ├── ShareDialog.tsx
│   │   │   ├── ShareWithUserDialog.tsx
│   │   │   └── PublicLinkDialog.tsx
│   │   └── ui/           # Radix UI primitives
│   │       ├── button.tsx
│   │       ├── input.tsx
│   │       ├── dialog.tsx
│   │       ├── select.tsx
│   │       ├── card.tsx
│   │       ├── alert-dialog.tsx
│   │       ├── avatar.tsx
│   │       ├── dropdown-menu.tsx
│   │       ├── label.tsx
│   │       ├── Toast.tsx
│   │       ├── ToastContainer.tsx
│   │       └── ConfirmDialog.tsx
│   ├── contexts/          # React contexts
│   │   └── ToastContext.tsx
│   ├── hooks/             # Custom React hooks
│   │   ├── index.ts
│   │   ├── useFiles.ts    # File operations
│   │   ├── useFolders.ts  # Folder operations
│   │   ├── usePermissions.ts # Permission operations
│   │   ├── useWebSocket.ts # WebSocket connection
│   │   ├── useDebounce.ts  # Debounced values
│   │   └── useToast.ts     # Toast notifications
│   ├── pages/             # Route pages
│   │   ├── auth/
│   │   │   ├── LoginPage.tsx
│   │   │   └── RegisterPage.tsx
│   │   ├── dashboard/
│   │   │   ├── DashboardPage.tsx
│   │   │   └── SharedWithMePage.tsx
│   │   └── public/
│   │       └── PublicFilePage.tsx
│   ├── routes/            # Router configuration
│   │   └── routes.tsx
│   ├── store/             # Redux store
│   │   ├── store.ts
│   │   ├── hooks.ts
│   │   ├── api/
│   │   │   ├── emptyApi.ts      # Base API configuration
│   │   │   └── generatedApi.ts  # Auto-generated from OpenAPI
│   │   └── slices/
│   │       └── authSlice.ts     # Auth state
│   ├── types/             # TypeScript types
│   │   └── websocket.types.ts
│   ├── utils/             # Utility functions
│   │   ├── api.ts         # API utilities
│   │   └── helpers.ts     # Helper functions
│   ├── config/            # Configuration
│   │   └── constants.ts   # App constants
│   ├── lib/               # Third-party configs
│   │   └── utils.ts       # Class name utilities
│   ├── App.tsx            # Root component
│   ├── main.tsx           # Entry point
│   └── index.css          # Global styles
├── .env                   # Environment variables
├── .dockerignore          # Docker ignore patterns
├── docker-compose.yml     # Production Docker config
├── docker-compose.dev.yml # Development Docker config
├── Dockerfile             # Production Dockerfile
├── Dockerfile.dev         # Development Dockerfile
├── nginx.conf             # Nginx configuration
├── vite.config.ts         # Vite configuration
├── tailwind.config.js     # Tailwind CSS config
├── tsconfig.json          # TypeScript config
└── package.json           # Dependencies
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** 20+ (LTS recommended)
- **npm** or **yarn**
- **Backend API** running (VReal-server)

### Installation

```bash
# Clone repository (if not already)
git clone https://github.com/your-username/VReal.git
cd VReal/VReal-client

# Install dependencies
npm install

# Copy environment file
cp .env.example .env

# Edit .env and configure API URL
# VITE_API_URL=http://localhost:3000
```

### Development

```bash
# Start development server (with HMR)
npm run dev

# Access at http://localhost:5173
```

**Features in dev mode:**
- ⚡ Hot Module Replacement (HMR)
- 🔍 Source maps for debugging
- 🎨 Tailwind JIT compilation
- 📊 React DevTools support

### Build for Production

```bash
# Build optimized production bundle
npm run build

# Preview production build locally
npm run preview

# Serve at http://localhost:4173
```

### Generate API Client

After backend OpenAPI spec changes:

```bash
# Regenerate RTK Query API from OpenAPI
npm run generate-api

# This creates src/store/api/generatedApi.ts
```

---

## 🐳 Docker

### Production

```bash
# Build image
docker build -t vreal-client .

# Run container
docker run -p 5173:80 -e VITE_API_URL=http://api.example.com vreal-client

# Or use docker-compose
docker-compose up -d
```

### Development

```bash
# Start with hot-reload
docker-compose -f docker-compose.dev.yml up -d

# View logs
docker-compose -f docker-compose.dev.yml logs -f

# Changes to src/ trigger automatic reload
```

---

## ⚙️ Environment Variables

Create `.env` in project root:

```env
# Backend API URL
VITE_API_URL=http://localhost:3000

# WebSocket URL (same as API usually)
VITE_WS_URL=http://localhost:3000
```

**Production example:**

```env
VITE_API_URL=https://api.vreal.com
VITE_WS_URL=https://api.vreal.com
```

---

## 📚 Key Concepts

### Custom Hooks Pattern

All API operations use custom hooks:

```typescript
// useFiles.ts
export const useFiles = () => {
  const { uploadFile, renameFile, removeFile } = useFileMutations();
  
  return {
    uploadFile,
    renameFile,
    removeFile,
    // ... more operations
  };
};

// Component usage
const { uploadFile } = useFiles();
await uploadFile(file, folderId);
```

### Toast Notifications

```typescript
import { useToast } from './hooks';

const { showToast } = useToast();

// Success
showToast('File uploaded successfully', 'success');

// Error
showToast('Failed to upload file', 'error');
```

### Confirmation Dialogs

```typescript
import { ConfirmDialog } from './components/ui/ConfirmDialog';

const [isOpen, setIsOpen] = useState(false);

<ConfirmDialog
  isOpen={isOpen}
  onClose={() => setIsOpen(false)}
  onConfirm={handleDelete}
  title="Delete File"
  description="Are you sure? This cannot be undone."
  variant="destructive"
/>
```

### WebSocket Integration

```typescript
// Automatically connects in DashboardLayout
import { useWebSocket } from './hooks/useWebSocket';

useWebSocket(); // Auto-invalidates cache on events
```

---

## 🎨 UI Components

### Radix UI Primitives

All components use Radix UI for accessibility:

- **Button** - Primary, secondary, destructive, outline variants
- **Input** - Text input with validation states
- **Dialog** - Modal dialogs
- **Select** - Dropdown selections
- **Card** - Content containers
- **AlertDialog** - Confirmation dialogs
- **Avatar** - User avatars
- **DropdownMenu** - Context menus
- **Toast** - Notification toasts

### Component Variants

```typescript
<Button variant="default">Default</Button>
<Button variant="destructive">Delete</Button>
<Button variant="outline">Cancel</Button>
<Button variant="ghost">Subtle</Button>
```

---

## 🔧 Scripts

```bash
# Development
npm run dev              # Start dev server
npm run build            # Build for production
npm run preview          # Preview production build

# API Generation
npm run generate-api     # Generate RTK Query API from OpenAPI

# Code Quality
npm run lint             # Run ESLint
npm run type-check       # TypeScript type checking

# Docker
docker-compose up -d                        # Production
docker-compose -f docker-compose.dev.yml up # Development
```

---

## 🧪 Testing

```bash
# Run tests (when configured)
npm run test

# Run tests in watch mode
npm run test:watch

# Coverage report
npm run test:coverage
```

---

## 📖 Documentation

- **Main README:** [../README.md](../README.md) - Project overview
- **Docker Guide:** [../DOCKER_GUIDE.md](../DOCKER_GUIDE.md) - Docker deployment
- **Backend API:** [../VReal-server/API_DOCUMENTATION.md](../VReal-server/API_DOCUMENTATION.md)
- **Email Setup:** [../VReal-server/EMAIL_SETUP_GUIDE.md](../VReal-server/EMAIL_SETUP_GUIDE.md)

---

## 🚀 Deployment

### Static Hosting (Recommended)

Deploy production build to:
- **Vercel** (recommended for Vite)
- **Netlify**
- **Cloudflare Pages**
- **AWS S3 + CloudFront**
- **GitHub Pages**

### Build Configuration

Update `VITE_API_URL` for production:

```bash
VITE_API_URL=https://api.yourdomain.com npm run build
```

### Nginx (Self-hosted)

Use included `nginx.conf`:

```nginx
server {
    listen 80;
    root /usr/share/nginx/html;
    
    location / {
        try_files $uri $uri/ /index.html;
    }
}
```

---

## 🤝 Contributing

1. Follow component structure in `src/components/`
2. Use TypeScript strictly (no `any` types)
3. All API calls must use RTK Query hooks
4. Add toast notifications for user actions
5. Use ConfirmDialog for destructive actions
6. Follow Radix UI patterns for new components
7. Keep components small and focused

---

## 📝 License

MIT License - See [LICENSE](../LICENSE) file

---

## 🙏 Acknowledgments

Built with amazing tools:
- [React](https://react.dev/)
- [Vite](https://vitejs.dev/)
- [Radix UI](https://www.radix-ui.com/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Redux Toolkit](https://redux-toolkit.js.org/)
- [Lucide Icons](https://lucide.dev/)

---

<p align="center">Made with ❤️ for modern file sharing</p>
