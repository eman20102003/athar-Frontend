# Athar — Frontend

The frontend of **Athar**, an Arabic digital library platform that allows users to browse, purchase, and read e-books through a modern and responsive web interface.

🔗 **Live Website:** https://athar-lac-nine.vercel.app/  
🔗 **Backend API:** https://athar-backend-xdye.onrender.com/

---

## Screenshots

### Home Page
![Home Page](./screenshots/home.png)

### Book Details
![Book Details](./screenshots/book-details.png)

### Reader
![Reader](./screenshots/reader.png)

### AI Assistant
![AI Assistant](./screenshots/ai-assistant.png)

### User Profile
![Profile](./screenshots/profile.png)

### Admin Dashboard
![Admin Dashboard](./screenshots/admin-dashboard.png)

---

## Overview

Athar Frontend provides the user interface for the platform, enabling users to interact with all system features through a clean and responsive experience.

The application includes:

- User authentication
- Book browsing and searching
- Book details and reviews
- Online book purchasing
- PDF reading interface
- Personal library management
- AI assistant interface
- Administrative dashboard for managing books and users

The project is built using a component-based architecture, making the codebase modular, reusable, and easy to maintain.

---

## Technologies

- React.js (Vite)
- React Router
- TanStack Query (React Query)
- Axios
- React PDF
- Framer Motion
- Lucide React
- Stripe React
- React Toastify

---

## Project Structure

```text
src/
├── api/             # API service functions
├── components/      # Reusable UI components
├── context/         # Global application contexts
├── hooks/           # Custom React hooks
├── pages/           # Application pages
├── routes/          # Route configuration and protection
├── styles/          # Global styles and themes
└── utils/           # Helper functions
```

### Directory Description

| Folder | Description |
|---------|-------------|
| **api/** | Functions responsible for communicating with the backend API. |
| **components/** | Reusable UI components. |
| **context/** | Global state management. |
| **hooks/** | Custom React hooks. |
| **pages/** | Main application pages. |
| **routes/** | Application routing configuration. |
| **styles/** | Global styles and themes. |
| **utils/** | Shared helper functions. |

---

## Architecture

The frontend follows a modular, component-based architecture.

- **Pages** represent complete screens.
- **Components** provide reusable UI elements.
- **API services** handle communication with the backend.
- **Contexts** manage global application state.
- **Custom hooks** encapsulate reusable logic.
- **Utilities** provide helper functions used across the application.

This architecture improves maintainability, scalability, and code reusability.
