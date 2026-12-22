import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { ThemeSettingsProvider } from './contexts/ThemeSettingsContext';
import { Layout } from './components/layout/Layout';
import { LoginPage } from './pages/LoginPage';
import { RegisterPage } from './pages/RegisterPage';
import { DashboardPage } from './pages/DashboardPage';
import { NewAnalysisPage } from './pages/NewAnalysisPage';
import { AnalysisDetailPage } from './pages/AnalysisDetailPage';
import { ComparePage } from './pages/ComparePage';
import { CrisisCenterPage } from './pages/CrisisCenterPage';
import { HistoryPage } from './pages/HistoryPage';
import { AdminPage } from './pages/AdminPage';
import { ZaloAssistantPage } from './pages/ZaloAssistantPage';
import { HcmcMarketPage } from './pages/HcmcMarketPage';
import { LoadingSpinner } from './components/ui/LoadingSpinner';

const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { token, isLoading } = useAuth();
  if (isLoading) return <LoadingSpinner text="Đang kiểm tra quyền truy cập..." />;
  return token ? <>{children}</> : <Navigate to="/login" replace />;
};

const AdminRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user, token, isLoading } = useAuth();
  if (isLoading) return <LoadingSpinner text="Đang kiểm tra quyền Admin..." />;
  if (!token) return <Navigate to="/login" replace />;
  return user?.role === 'ADMIN' ? <>{children}</> : <Navigate to="/" replace />;
};

export const App: React.FC = () => {
  return (
    <AuthProvider>
      <ThemeSettingsProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />

            <Route
              path="/"
              element={
                <ProtectedRoute>
                  <Layout />
                </ProtectedRoute>
              }
            >
              <Route index element={<DashboardPage />} />
              <Route path="hcmc-market" element={<HcmcMarketPage />} />
              <Route path="analysis/new" element={<NewAnalysisPage />} />
              <Route path="analysis/:id" element={<AnalysisDetailPage />} />
              <Route path="compare" element={<ComparePage />} />
              <Route path="crisis" element={<CrisisCenterPage />} />
              <Route path="zalo-assistant" element={<ZaloAssistantPage />} />
              <Route path="history" element={<HistoryPage />} />
              <Route
                path="admin"
                element={
                  <AdminRoute>
                    <AdminPage />
                  </AdminRoute>
                }
              />
            </Route>

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </BrowserRouter>
      </ThemeSettingsProvider>
    </AuthProvider>
  );
};

export default App;
