import { Routes, Route } from 'react-router-dom'

import HomePage from './pages/HomePage'
import WishFormPage from './pages/WishFormPage'
import ConfirmationPage from './pages/ConfirmationPage'
import GiftPage from './pages/GiftPage'
import LivreOrPage from './pages/LivreOrPage'
import SouvenirsPage from './pages/SouvenirsPage'
import AdminLoginPage from './pages/admin/AdminLoginPage'
import AdminDashboardPage from './pages/admin/AdminDashboardPage'
import ProtectedAdminRoute from './components/admin/ProtectedAdminRoute'

function App() {
  return (
    <Routes>
      {/* Parcours visiteur public */}
      <Route path="/" element={<HomePage />} />
      <Route path="/voeux" element={<WishFormPage />} />
      <Route path="/confirmation" element={<ConfirmationPage />} />
      <Route path="/cadeau" element={<GiftPage />} />
      <Route path="/livre-or" element={<LivreOrPage />} />
      <Route path="/souvenirs" element={<SouvenirsPage />} />

      {/* Espace admin */}
      <Route path="/admin/login" element={<AdminLoginPage />} />
      <Route
        path="/admin"
        element={
          <ProtectedAdminRoute>
            <AdminDashboardPage />
          </ProtectedAdminRoute>
        }
      />
    </Routes>
  )
}

export default App
