import { Routes, Route } from "react-router-dom";
import 'bootstrap/dist/css/bootstrap.min.css';

//  import { MainLayout } from "./ui/layouts/MainLayout";

import { ApiClient } from "./infrastructure/api/ApiClient";
import { HttpUserRepository } from "./infrastructure/repositories/HttpUserRepository";
import { UserService } from "./application/services/UserService";
import LoginPage from "./ui/pages/LoginPage";
import UsersPage from './ui/pages/UsersPage';

// Dependency Injection Setup
const apiClient = new ApiClient();
const userRepository = new HttpUserRepository(apiClient);
const userService = new UserService(userRepository);

function App() {
  return (
    // <MainLayout>
      <Routes>
        {/* Home */}
        <Route
          path="/"
          element={
            <div className="home-page">
              <h1>Welcome to React Clean Architecture</h1>
              <p>
                This application demonstrates Clean Architecture principles
                with React 19.
              </p>
              <a href="/users" className="btn btn-primary">
                View Users
              </a>
            </div>
          }
        />

        {/* Users */}
        <Route path="/users" element={<UsersPage />} />

        {/* About */}
        <Route
          path="/about"
          element={
            <div className="about-page">
              <h1>About This Application</h1>
              <h2>Clean Architecture Layers</h2>
              <ul>
                <li>
                  <strong>Domain:</strong> Business entities and rules
                </li>
                <li>
                  <strong>Application:</strong> Use cases and services
                </li>
                <li>
                  <strong>Infrastructure:</strong> External integrations
                </li>
                <li>
                  <strong>UI:</strong> React components and pages
                </li>
              </ul>

              <h2>React Features Used</h2>
              <ul>
                <li>Custom hooks for state management</li>
                <li>Optimistic updates for better UX</li>
                <li>Form handling with controlled components</li>
                <li>TypeScript for type safety</li>
                <li>Clean Architecture separation</li>
              </ul>
            </div>
          }
        />

        {/* ✅ Login Page */}
        <Route path="/login" element={<LoginPage />} />
      </Routes>
    // </MainLayout>
  );
}

export default App;
