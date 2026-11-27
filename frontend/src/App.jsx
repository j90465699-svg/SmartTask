import { Navigate, Route, Routes } from 'react-router';
import AppLayout from './layouts/AppLayout.jsx';
import AuthLayout from './layouts/AuthLayout.jsx';
import ForgotPasswordPage from './pages/auth/ForgotPasswordPage.jsx';
import LoginPage from './pages/auth/LoginPage.jsx';
import OnboardingPage from './pages/auth/OnboardingPage.jsx';
import RegisterPage from './pages/auth/RegisterPage.jsx';
import ResetPasswordPage from './pages/auth/ResetPasswordPage.jsx';
import VerifyEmailPage from './pages/auth/VerifyEmailPage.jsx';
import DashboardPage from './pages/DashboardPage.jsx';
import ModulePlaceholderPage from './pages/ModulePlaceholderPage.jsx';
import MyTasksPage from './pages/MyTasksPage.jsx';
import NotFoundPage from './pages/NotFoundPage.jsx';
import { PLACEHOLDER_NAV_ITEMS } from './utils/navigationConfig.js';

function App() {
  return (
    <Routes>
      <Route element={<AuthLayout />}>
        <Route path="login" element={<LoginPage />} />
        <Route path="register" element={<RegisterPage />} />
        <Route path="verify-email" element={<VerifyEmailPage />} />
        <Route path="forgot-password" element={<ForgotPasswordPage />} />
        <Route path="reset-password" element={<ResetPasswordPage />} />
        <Route path="onboarding" element={<OnboardingPage />} />
      </Route>

      <Route path="/" element={<AppLayout />}>
        <Route index element={<Navigate to="/dashboard" replace />} />
        <Route path="dashboard" element={<DashboardPage />} />
        <Route path="tasks" element={<MyTasksPage />} />
        {PLACEHOLDER_NAV_ITEMS.map((item) => (
          <Route
            key={item.id}
            path={item.path.replace(/^\//, '')}
            element={<ModulePlaceholderPage module={item} />}
          />
        ))}
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}

export default App;
