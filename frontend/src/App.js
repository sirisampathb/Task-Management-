import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AuthProvider } from './auth/AuthProvider';
import RequireAuth from './auth/RequireAuth';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import TaskDashboard from './pages/TaskDashboard';
import TaskFormPage from './pages/TaskFormPage';
import './App.css';

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route
        path="/tasks"
        element={
          <RequireAuth>
            <TaskDashboard />
          </RequireAuth>
        }
      />
      <Route
        path="/tasks/new"
        element={
          <RequireAuth>
            <TaskFormPage />
          </RequireAuth>
        }
      />
      <Route
        path="/tasks/:id/edit"
        element={
          <RequireAuth>
            <TaskFormPage />
          </RequireAuth>
        }
      />
      <Route path="/" element={<Navigate to="/tasks" replace />} />
      <Route path="*" element={<Navigate to="/tasks" replace />} />
    </Routes>
  );
};

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
