import { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import { PortalSwitcher } from './components/PortalSwitcher';

// Staff Operations Portal (7 Desktop Stitch Screens)
import { StaffPinLoginPage } from './pages/staff/StaffPinLoginPage';
import { StaffPosPage } from './pages/staff/StaffPosPage';
import { StaffKdsPage } from './pages/staff/StaffKdsPage';
import { StaffTablesPage } from './pages/staff/StaffTablesPage';
import { StaffInventoryPage } from './pages/staff/StaffInventoryPage';
import { StaffBillingPage } from './pages/staff/StaffBillingPage';
import { StaffQrCardsPage } from './pages/staff/StaffQrCardsPage';

// Owner / Admin Portal (6 Desktop Stitch Screens)
import { OwnerAnalyticsPage } from './pages/owner/OwnerAnalyticsPage';
import { OwnerBrandStudioPage } from './pages/owner/OwnerBrandStudioPage';
import { OwnerMenuConfigPage } from './pages/owner/OwnerMenuConfigPage';
import { OwnerExperiencePage } from './pages/owner/OwnerExperiencePage';
import { OwnerStaffRolesPage } from './pages/owner/OwnerStaffRolesPage';
import { OwnerBranchesPage } from './pages/owner/OwnerBranchesPage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0 });
  }, [pathname]);
  return null;
}

export function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <ScrollToTop />
        <Routes>
          {/* Default Desktop Entry → Staff Shift PIN Login */}
          <Route path="/" element={<Navigate to="/staff/login" replace />} />

          {/* Staff Operations Routes (7 screens) */}
          <Route path="/staff/login" element={<StaffPinLoginPage />} />
          <Route path="/staff/pos" element={<StaffPosPage />} />
          <Route path="/staff/kds" element={<StaffKdsPage />} />
          <Route path="/staff/tables" element={<StaffTablesPage />} />
          <Route path="/staff/inventory" element={<StaffInventoryPage />} />
          <Route path="/staff/billing" element={<StaffBillingPage />} />
          <Route path="/staff/qr-cards" element={<StaffQrCardsPage />} />

          {/* Owner / Admin Routes (6 screens) */}
          <Route path="/owner/analytics" element={<OwnerAnalyticsPage />} />
          <Route path="/owner/brand" element={<OwnerBrandStudioPage />} />
          <Route path="/owner/menu" element={<OwnerMenuConfigPage />} />
          <Route path="/owner/experience" element={<OwnerExperiencePage />} />
          <Route path="/owner/staff" element={<OwnerStaffRolesPage />} />
          <Route path="/owner/branches" element={<OwnerBranchesPage />} />

          <Route path="*" element={<Navigate to="/staff/login" replace />} />
        </Routes>
        <PortalSwitcher />
      </BrowserRouter>
    </AppProvider>
  );
}

export default App;
