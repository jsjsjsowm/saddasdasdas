# 🚀 Telegram Mini App Fullstack Template

A production-ready Telegram Mini App built with React + Vite + TailwindCSS frontend and NestJS + TypeScript backend.

## ✨ Features

### Frontend
- **React 18** with TypeScript
- **Vite** for fast development and building
- **TailwindCSS** for styling with Telegram theme integration
- **Framer Motion** for smooth animations
- **Zustand** for state management
- **React Hook Form** with Zod validation
- **Telegram WebApp SDK** integration

### Backend
- **NestJS** with TypeScript
- **Multi-database support**: PostgreSQL, MongoDB, Redis
- **Prisma ORM** for database management
- **Winston** logging
- **JWT** authentication
- **Docker** containerization

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- Docker & Docker Compose
- pnpm (recommended)

### Installation

1. Clone and install dependencies:
```bash
# Install frontend dependencies
cd frontend
pnpm install

# Install backend dependencies
cd ../backend
pnpm install
```

2. Start development environment:
```bash
# Start databases with Docker
docker-compose up -d

# Start backend
cd backend
pnpm run start:dev

# Start frontend (in another terminal)
cd frontend
pnpm run dev
```

3. Open Telegram and navigate to your bot's Mini App

## 📁 Project Structure

```
├── frontend/                 # React frontend
│   ├── src/
│   │   ├── components/      # Reusable components
│   │   ├── pages/          # Page components
│   │   ├── store/          # Zustand stores
│   │   ├── hooks/          # Custom hooks
│   │   ├── utils/          # Utility functions
│   │   └── types/          # TypeScript types
│   ├── public/
│   └── package.json
├── backend/                 # NestJS backend
│   ├── src/
│   │   ├── modules/        # Feature modules
│   │   ├── common/         # Shared utilities
│   │   ├── config/         # Configuration
│   │   └── database/       # Database setup
│   └── package.json
├── docker-compose.yml      # Development databases
└── README.md
```

## 🛠️ Development

### Frontend Commands
```bash
cd frontend
pnpm run dev          # Start development server
pnpm run build        # Build for production
pnpm run preview      # Preview production build
pnpm run test         # Run tests
pnpm run lint         # Lint code
```

### Backend Commands
```bash
cd backend
pnpm run start:dev    # Start development server
pnpm run build        # Build for production
pnpm run start:prod   # Start production server
pnpm run test         # Run tests
pnpm run db:migrate   # Run database migrations
```

## 🐳 Docker Deployment

```bash
# Build and start all services
docker-compose -f docker-compose.prod.yml up --build

# Scale services
docker-compose -f docker-compose.prod.yml up --scale backend=3
```

## 📝 Environment Variables

Copy `.env.example` to `.env` and configure:

### Backend (.env)
```env
NODE_ENV=development
PORT=3000
DATABASE_URL=postgresql://user:password@localhost:5432/telegram_app
MONGODB_URL=mongodb://localhost:27017/telegram_app
REDIS_URL=redis://localhost:6379
JWT_SECRET=your-secret-key
TELEGRAM_BOT_TOKEN=your-bot-token
```

### Frontend (.env)
```env
VITE_API_URL=http://localhost:3000
VITE_TELEGRAM_BOT_USERNAME=your_bot_username
```

## 🧪 Testing

- **Frontend**: Vitest + React Testing Library
- **Backend**: Jest + Supertest
- **E2E**: Playwright (optional)

## 📚 Documentation

- [Frontend Architecture](./frontend/README.md)
- [Backend API Documentation](./backend/README.md)
- [Deployment Guide](./docs/deployment.md)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests
5. Submit a pull request

## 📄 License

MIT License - see [LICENSE](./LICENSE) file for details.
