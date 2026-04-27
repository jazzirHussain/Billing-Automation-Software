# 🚀 SwiftGST | Modern GST Billing & Inventory Management

[![React](https://img.shields.io/badge/React-18.x-61DAFB?style=flat-square&logo=react)](https://reactjs.org/)
[![Node.js](https://img.shields.io/badge/Node.js-LTS-339933?style=flat-square&logo=node.js)](https://nodejs.org/)
[![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-47A248?style=flat-square&logo=mongodb)](https://www.mongodb.com/)
[![Redux](https://img.shields.io/badge/Redux-Toolkit-764ABC?style=flat-square&logo=redux)](https://redux-toolkit.js.org/)
[![MUI](https://img.shields.io/badge/MUI-v5-007FFF?style=flat-square&logo=mui)](https://mui.com/)
[![License: ISC](https://img.shields.io/badge/License-ISC-blue.svg?style=flat-square)](https://opensource.org/licenses/ISC)

**SwiftGST** is a robust, full-stack MERN application designed to streamline GST billing, customer management, and inventory tracking for modern businesses. Built with a focus on scalability, security, and a premium user experience.

---

## 👨‍💻 Hirer's Perspective: Technical Deep Dive

This project demonstrates a high level of proficiency in building production-ready web applications. Below are the key technical architectural decisions and implementations:

### 🏗️ Architecture & State Management
- **Centralized State Management**: Utilizes **Redux Toolkit** for predictable state updates across complex modules like Customer lists, Auth states, and UI notifications.
- **RESTful API Design**: Implemented a clean separation of concerns with Express routers, controllers, and Mongoose models.
- **Protected Routing**: Advanced React Router configuration with `PrivateRoute` wrappers to ensure secure access to business-critical data.

### 🔐 Security & Authentication
- **Passport.js Integration**: Implementation of session-based authentication using `passport-magic-link` and standard strategies, showcasing knowledge of modern authentication flows.
- **Session Persistence**: Secure session management backed by **MongoDB (Connect-Mongo)** to maintain user state across server restarts.
- **Schema Validation**: Rigorous data integrity using **Yup** on the frontend and **Mongoose** schemas on the backend.

### 🎨 Modern UI/UX Engineering
- **Responsive Design**: Leverages **Material UI (MUI v5)** and custom hooks (`useMediaQuery`) to ensure a seamless experience from mobile to ultra-wide displays.
- **Efficient Data Loading**: Implementation of **Infinite Scrolling** for large datasets (Customers/Products) to optimize DOM performance.
- **Form Management**: Standardized form handling via **Formik**, reducing boilerplate and improving maintainability.

---

## 🛠️ Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | React 18, Redux Toolkit, Material UI, React Router 6, Axios, Formik/Yup |
| **Backend** | Node.js, Express, Passport.js, Express-Session |
| **Database** | MongoDB, Mongoose ODM |
| **Tools** | Concurrent, Chalk (for API logging), Dotenv, Nodemon |

---

## 🌟 Key Features

- **📊 Dynamic Dashboard**: Real-time business overview and metrics.
- **👥 Customer CRM**: Comprehensive customer profiles with GSTIN tracking and search functionality.
- **📦 Inventory Management**: Specialized product tracking module with detailed attributes.
- **🧾 E-way Bill Engine**: Integrated module for generating and managing E-way bills (In-progress/Beta).
- **🛡️ Secure Auth**: Magic link and password-based login for enhanced security.
- **📱 Mobile-First UI**: Fully adaptive interface for on-the-go business management.

---

## 📁 Project Structure

```bash
swiftGST/
├── client/              # React Frontend
│   ├── src/
│   │   ├── Components/  # Reusable UI components (Modals, Tables, etc.)
│   │   ├── Pages/       # View-level components (Dashboard, Customers, etc.)
│   │   ├── Redux/       # State slices and store configuration
│   │   ├── Services/    # API abstraction layer
│   │   └── theme.js     # Custom MUI theme configuration
├── server/              # Node/Express Backend
│   ├── controller/      # Request handlers & business logic
│   ├── model/           # Mongoose schemas
│   ├── route/           # API endpoint definitions
│   ├── middleware/      # Auth & error handling middlewares
│   └── index.js         # Entry point & server configuration
└── package.json         # Root scripts for concurrent development
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- MongoDB Atlas account or local MongoDB instance

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/swiftGST.git
   cd swiftGST
   ```

2. **Setup Server Environment**
   Navigate to `/server` and create a `.env.development` file:
   ```env
   PORT=3001
   MONGO_URL=your_mongodb_connection_string
   SESSION_SECRET=your_secret_key
   ```

3. **Install Dependencies**
   ```bash
   # From the root directory
   npm install
   cd client && npm install
   cd ../server && npm install
   ```

4. **Run in Development Mode**
   ```bash
   # From the root directory
   npm run dev
   ```
   The client will run on `http://localhost:3000` and server on `http://localhost:3001`.

---

## 🗺️ Roadmap
- [ ] Integration with GST API for real-time validation.
- [ ] PDF Generation for Invoices using `react-pdf`.
- [ ] Advanced Analytics and Charts for Dashboard.
- [ ] Multi-tenant support for multiple businesses.

---

## 📧 Contact & Links

- **Developer**: [Jazir](https://github.com/your-profile)
- **Project Link**: [https://github.com/yourusername/swiftGST](https://github.com/yourusername/swiftGST)

---
*Developed with ❤️ to simplify business accounting.*
