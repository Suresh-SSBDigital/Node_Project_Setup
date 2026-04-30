import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { TdrProvider } from './context/TDRContext'

// Auth
import SignUp from './pages/AuthPages/SignUp'
import SignIn from './pages/AuthPages/SignIn'
import ForgotPassword from './pages/AuthPages/ForgetPassword'
import Profile from './pages/Profile/Profile'
import Settings from './pages/Settings/Settings'

// Dashboard
import {
  ApplyTdrPage,
  AuditLogsPage,
  CertificateLedgerPage,
  CertificatesPage,
  DashboardPage,
  PurchaseNotificationPage,
  SaleNotificationPage,
  TransferPage,
  UtilizationPage,
  VerificationPage,
  DashboardLayout,
} from './modules/dashboard'

function App() {
  return (
    <TdrProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<SignIn />} />
          <Route path="/signup" element={<SignUp />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />

          <Route path="/dashboard" element={<DashboardLayout />}>
            <Route index element={<DashboardPage />} />
            <Route path="apply" element={<ApplyTdrPage />} />
            <Route path="certificates" element={<CertificatesPage />} />
            <Route path="certificates/:sno" element={<CertificateLedgerPage />} />
            <Route path="transfer" element={<TransferPage />} />
            <Route path="utilization" element={<UtilizationPage />} />
            <Route path="purchase-notifications" element={<PurchaseNotificationPage />} />
            <Route path="sale-notifications" element={<SaleNotificationPage />} />
            <Route path="verification" element={<VerificationPage />} />
            <Route path="audit-logs" element={<AuditLogsPage />} />
            <Route path="profile" element={<Profile />} />
            <Route path="site-settings" element={<Settings />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </TdrProvider>
  )
}

export default App