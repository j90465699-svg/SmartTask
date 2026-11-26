import AppLayout from './layouts/AppLayout.jsx';
import DashboardPage from './pages/DashboardPage.jsx';

function App() {
  return (
    <AppLayout pageTitle="Dashboard" breadcrumb="SmartTask Workspace / Overview">
      <DashboardPage />
    </AppLayout>
  );
}

export default App;
