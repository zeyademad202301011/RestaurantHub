# 🍽️ Restaurant Website

A comprehensive restaurant management platform built with Laravel (backend) and React (frontend), adapted from the Courseal learning platform.

## 🚀 Quick Start

### Option 1: Windows Batch File (Recommended)
```bash
# Double-click this file or run from command line:
start_servers.bat
```

### Option 2: Manual Start

#### Terminal 1 - Backend Server:
```bash
cd restaurant/backend
php artisan serve --port=8003
```

#### Terminal 2 - Frontend Server:
```bash
cd restaurant/frontend
npm run dev
```

## 🌐 Access URLs

- **Frontend:** http://localhost:3002
- **Backend:** http://localhost:8003
- **API:** http://localhost:8003/api

## 👥 User Roles

- **Customer** - Browse menu, make reservations, place orders
- **Staff** - Manage menu, handle orders, view reservations
- **Restaurant Owner** - Manage restaurant profile, view analytics
- **Admin** - Platform administration

## 🍽️ Core Features

### Restaurant Management
- Restaurant profile management
- Menu categories and items
- Staff management
- Analytics dashboard

### Menu System
- Menu categories (Appetizers, Main Courses, etc.)
- Menu items with images, descriptions, prices
- Customization options
- Availability management

### Reservation System
- Table booking with calendar
- Table management
- Reservation confirmations
- Modification capabilities

### Online Ordering
- Shopping cart functionality
- Checkout process
- Order tracking
- Payment integration

### Customer Features
- User profiles and preferences
- Reviews and ratings
- Order history
- Favorites system

## 🛠️ Development

### Backend (Laravel)
- PHP 8.2+
- Laravel 12
- MongoDB
- Laravel Sanctum

### Frontend (React)
- React 18
- TypeScript
- Vite
- Tailwind CSS
- Zustand (State Management)
- React Query

## 📁 Project Structure

```
restaurant/
├── backend/          # Laravel API
├── frontend/         # React App
├── start_servers.bat # Windows startup script
├── PRD.md           # Product Requirements Document
└── README.md        # This file
```

## 🔧 Setup Instructions

1. **Install Dependencies**
   ```bash
   # Backend
   cd restaurant/backend
   composer install
   
   # Frontend
   cd restaurant/frontend
   npm install
   ```

2. **Environment Setup**
   ```bash
   # Copy environment file
   cd restaurant/backend
   cp .env.example .env
   
   # Generate application key
   php artisan key:generate
   ```

3. **Database Setup**
   ```bash
   # Run migrations
   php artisan migrate
   
   # Seed database
   php artisan db:seed
   ```

4. **Start Servers**
   ```bash
   # Use the batch file or manual commands above
   ```

## 📝 Notes

- This project is adapted from the Courseal learning platform
- All learning-related functionality has been replaced with restaurant features
- User roles have been updated: `student` → `customer`, `instructor` → `staff`, `institution` → `owner`
- Added `restaurant_owner` role for restaurant management

## 🎯 Next Steps

1. Update database models for restaurant entities
2. Modify authentication for restaurant roles
3. Create restaurant-specific components
4. Implement menu management system
5. Add reservation and ordering features

