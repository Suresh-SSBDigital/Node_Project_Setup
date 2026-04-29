import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom'

// Auth
import SignUp from './pages/AuthPages/SignUp'
import SignIn from './pages/AuthPages/SignIn'
import ForgotPassword from './pages/AuthPages/ForgetPassword'

// Dashboard
import Dashboard from './pages/Dashboard/Dashboard';
import Profile from './pages/Profile/Profile'
import Settings from './pages/Settings/Settings'

// Layout
import DashboardLayout from './layouts/DashboardLayout'

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Auth */}
        <Route path="/" element={<SignIn />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />

        {/* Dashboard Layout Wrapper */}
        <Route path="/dashboard" element={<DashboardLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="profile" element={<Profile />} />
          <Route path="settings" element={<Settings />} />
        </Route>

      </Routes>
    </BrowserRouter>
  )
}

export default App