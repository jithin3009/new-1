
import React, { useState, useEffect } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Topbar from './components/Topbar';
import Dashboard from './pages/Dashboard';
import DebtorsInvoice from './pages/DebtorsInvoice';
import DebtorsOrders from './pages/DebtorsOrders';
import CreditorInvoice from './pages/CreditorInvoice';
import CreditorOrders from './pages/CreditorOrders';
import EmptyDocumentPage from './pages/EmptyDocumentPage';
import GeneralSettings from './pages/settings/GeneralSettings';
import MyProfile from './pages/settings/MyProfile';
import PlanSettings from './pages/settings/PlanSettings';
import EBillConfiguration from './pages/settings/EBillConfiguration';
import EdiConfiguration from './pages/settings/EdiConfiguration';
import EmailConfiguration from './pages/settings/EmailConfiguration';
import EmailInboundConfiguration from './pages/settings/EmailInboundConfiguration';
import ApiInboundConfiguration from './pages/settings/ApiInboundConfiguration';
import PrintConfiguration from './pages/settings/PrintConfiguration';
import SftpConfiguration from './pages/settings/SftpConfiguration';
import ChannelSettings from './pages/settings/ChannelSettings';
import ChannelPriority from './pages/settings/ChannelPriority';
import UserDetail from './pages/settings/UserDetail';
import Companies from './pages/Companies';
import CompanyDetail from './pages/CompanyDetail';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Onboarding from './pages/Onboarding';
import { LanguageProvider, useTranslation } from './contexts/LanguageContext';
import { AuthProvider, useAuth } from './contexts/AuthContext';

const AppContent: React.FC = () => {
  const { isAuthenticated } = useAuth();
  const [collapsed, setCollapsed] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const location = useLocation();
  const { t } = useTranslation();
  useEffect(() => {
    setIsTransitioning(true);
    const timer = setTimeout(() => {
      setIsTransitioning(false);
    }, 200);
    return () => clearTimeout(timer);
  }, [location.pathname]);

  const queryParams = new URLSearchParams(location.search);
  const hideShell = queryParams.get('shell') === 'false';
  
  const isAuthPage = location.pathname === '/login' || location.pathname === '/signup' || location.pathname === '/onboarding';

  if (!isAuthenticated) {
    return (
      <Routes>
       <Route path="/admin">
          <Route index element={<Navigate to="dashboard" replace />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="companies" element={<Companies />} />
          <Route path="companies/:id" element={<CompanyDetail />} />

          <Route path="debtors/invoice" element={<DebtorsInvoice />} />
          <Route path="debtors/orders" element={<DebtorsOrders />} />
          <Route path="debtors/delivery-notes" element={<EmptyDocumentPage title={t('delivery_notes')} parentLabel={t('debtors')} />} />
          <Route path="debtors/credit-notes" element={<EmptyDocumentPage title={t('credit_notes')} parentLabel={t('debtors')} />} />
          <Route path="creditors/invoice" element={<CreditorInvoice />} />
          <Route path="creditors/orders" element={<CreditorOrders />} />
          <Route path="creditors/delivery-notes" element={<EmptyDocumentPage title={t('delivery_notes')} parentLabel={t('creditors')} />} />
          <Route path="creditors/credit-notes" element={<EmptyDocumentPage title={t('credit_notes')} parentLabel={t('creditors')} />} />
          <Route path="settings/users/:userId" element={<UserDetail />} />

          <Route path="settings/profile" element={<GeneralSettings />} />
          <Route path="settings/channels" element={<ChannelSettings />} />
          <Route path="settings/channels/priority" element={<ChannelPriority />} />
          <Route path="settings/channels/ebill" element={<EBillConfiguration />} />
          <Route path="settings/channels/edi" element={<EdiConfiguration />} />
          <Route path="settings/channels/email" element={<EmailConfiguration />} />
          <Route path="settings/channels/print" element={<PrintConfiguration />} />
          <Route path="settings/inbound/sftp" element={<SftpConfiguration />} />
          <Route path="settings/inbound/email" element={<EmailInboundConfiguration />} />
          <Route path="settings/inbound/api" element={<EmptyDocumentPage title={t('rest_api')} parentLabel={t('data_ingestion')} />} />
          <Route path="settings/plans" element={<PlanSettings />} />
          <Route path="onboarding" element={<Onboarding />} />
        </Route>
         <Route path="*" element={<Navigate to="/admin" replace />} />
      </Routes>
    );
  }

  if (isAuthPage && (hideShell || location.pathname === '/onboarding')) {
    return (
      <Routes>
        <Route path="/login" element={<Navigate to="/dashboard" replace />} />
        <Route path="/signup" element={<Navigate to="/dashboard" replace />} />
        <Route path="/onboarding" element={<Onboarding />} />
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    );
  }

  return (
    <div className="flex h-screen bg-[#F5F7FA] dark:bg-[#050505] overflow-hidden font-sans text-slate-900 transition-colors duration-300 w-full max-w-full">
      {!hideShell && <Sidebar collapsed={collapsed} setCollapsed={setCollapsed} />}

      <div className="flex-1 flex flex-col min-w-0 overflow-hidden relative w-full">
        {!hideShell && <Topbar toggleSidebar={() => setCollapsed(!collapsed)} collapsed={collapsed} />}
        
        <main className={`flex-1 overflow-y-auto overflow-x-hidden custom-scrollbar bg-[#F5F7FA] dark:bg-[#050505] transition-all duration-300 ease-in-out ${isTransitioning ? 'opacity-0 translate-x-4' : 'opacity-100 translate-x-0'} w-full`}>
          <div className={`min-w-0 h-full w-full max-w-full ${hideShell ? 'p-0' : ''}`}>
            <Routes>
               <Route path="/" element={<Navigate to="/admin" replace />} />

              <Route path="/admin">
                <Route index element={<Navigate to="dashboard" replace />} />
                <Route path="dashboard" element={<Dashboard />} />
                <Route path="companies" element={<Companies />} />
                <Route path="companies/:id" element={<CompanyDetail />} />

                <Route path="debtors/invoice" element={<DebtorsInvoice />} />
                <Route path="debtors/orders" element={<DebtorsOrders />} />
                <Route path="debtors/delivery-notes" element={<EmptyDocumentPage title={t('delivery_notes')} parentLabel={t('debtors')} />} />
                <Route path="debtors/credit-notes" element={<EmptyDocumentPage title={t('credit_notes')} parentLabel={t('debtors')} />} />
                <Route path="creditors/invoice" element={<CreditorInvoice />} />
                <Route path="creditors/orders" element={<CreditorOrders />} />
                <Route path="creditors/delivery-notes" element={<EmptyDocumentPage title={t('delivery_notes')} parentLabel={t('creditors')} />} />
                <Route path="creditors/credit-notes" element={<EmptyDocumentPage title={t('credit_notes')} parentLabel={t('creditors')} />} />
                <Route path="settings/users/:userId" element={<UserDetail />} />

                <Route path="settings/profile" element={<MyProfile />} />
                <Route path="settings/organization" element={<GeneralSettings />} />
                <Route path="settings/channels" element={<ChannelSettings />} />
                <Route path="settings/channels/priority" element={<ChannelPriority />} />
                <Route path="settings/channels/ebill" element={<EBillConfiguration />} />
                <Route path="settings/channels/edi" element={<EdiConfiguration />} />
                <Route path="settings/channels/email" element={<EmailConfiguration />} />
                <Route path="settings/channels/print" element={<PrintConfiguration />} />
                <Route path="settings/inbound/sftp" element={<SftpConfiguration />} />
                <Route path="settings/inbound/email" element={<EmailInboundConfiguration />} />
                <Route path="settings/inbound/api" element={<EmptyDocumentPage title={t('rest_api')} parentLabel={t('data_ingestion')} />} />
                <Route path="settings/plans" element={<PlanSettings />} />
                <Route path="onboarding" element={<Onboarding />} />
              </Route>
              <Route path="*" element={<Navigate to="/admin" replace />} />
            </Routes>
          </div>
        </main>
      </div>
    </div>
  );
};

const App: React.FC = () => {
  return (
    <LanguageProvider>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </LanguageProvider>
  );
};

export default App;
