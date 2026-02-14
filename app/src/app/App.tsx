
import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Layout } from './components/Layout';
import { OnboardingPage } from './pages/OnboardingPage';
import { LoginPage } from './pages/LoginPage';
import { SignupPage } from './pages/SignupPage';
import { IndividualHomePage } from './pages/IndividualHomePage';
import { IndividualMapPage } from './pages/IndividualMapPage';
import { StoreDetailPage } from './pages/StoreDetailPage';
import { QueueStatusPage } from './pages/QueueStatusPage';
import { SettingsPage } from './pages/SettingsPage';
import { BusinessHomePage } from './pages/BusinessHomePage';
import { BusinessQueueListPage } from './pages/BusinessQueueListPage';
import { ReservationPage } from './pages/ReservationPage';
import { BusinessSettingsPage } from './pages/BusinessSettingsPage';
import { MyPage } from './pages/MyPage';
import { AppProvider } from './context/AppContext'; // Update path if needed
import { Toaster } from 'sonner';

export default function App() {
  return (
    <BrowserRouter>
      <AppProvider>
        <Layout>
          <Routes>
            <Route path="/" element={<OnboardingPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/signup" element={<SignupPage />} />
            
            {/* Individual Routes */}
            <Route path="/individual/home" element={<IndividualHomePage />} />
            <Route path="/individual/map" element={<IndividualMapPage />} />
            <Route path="/individual/store/:id" element={<StoreDetailPage />} />
            <Route path="/individual/reservation/:id" element={<ReservationPage />} />
            <Route path="/individual/queue" element={<QueueStatusPage />} />
            <Route path="/individual/settings" element={<SettingsPage />} />
            <Route path="/individual/mypage" element={<MyPage />} />
            
            {/* Business Routes */}
            <Route path="/business/home" element={<BusinessHomePage />} />
            <Route path="/business/queue-list" element={<BusinessQueueListPage />} />
            <Route path="/business/settings" element={<BusinessSettingsPage />} />
            
            {/* Redirects */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
          <Toaster position="top-center" richColors />
        </Layout>
      </AppProvider>
    </BrowserRouter>
  );
}
