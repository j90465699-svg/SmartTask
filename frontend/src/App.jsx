import { Navigate, Route, Routes } from 'react-router';
import AppLayout from './layouts/AppLayout.jsx';
import DashboardPage from './pages/DashboardPage.jsx';
import ModulePlaceholderPage from './pages/ModulePlaceholderPage.jsx';
import MyTasksPage from './pages/MyTasksPage.jsx';
import NotFoundPage from './pages/NotFoundPage.jsx';
import { PLACEHOLDER_NAV_ITEMS } from './utils/navigationConfig.js';

function App() {
  return (
    <Routes>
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
