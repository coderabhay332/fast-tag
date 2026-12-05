import { BrowserRouter, Routes, Route } from 'react-router-dom'
import ProtectedRoute from './components/ProtectedRoute'
import AdminRoute from './components/AdminRoute'
import Login from './pages/Login'
import Register from './pages/Register'
import CreateApplication from './pages/CreateApplication'
import Payment from './pages/Payment'
import VehicleDetails from './pages/VehicleDetails'
import StatusPage from './pages/Status'
import AdminDashboard from './pages/AdminDashboard'
import Profile from './pages/Profile'
import Navbar from './components/Navbar'
import Container from './components/Container'

function App() {
  return (

    
    <BrowserRouter>
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <Container>
          <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route element={<ProtectedRoute />}>
            <Route path="/" element={<CreateApplication />} />
            <Route path="/create" element={<CreateApplication />} />
            <Route path="/payment/:id" element={<Payment />} />
            <Route path="/details/:id" element={<VehicleDetails />} />
            <Route path="/status/:id" element={<StatusPage />} />
            <Route path="/profile" element={<Profile />} />
          </Route>
          <Route element={<AdminRoute />}>
            <Route path="/admin" element={<AdminDashboard />} />
          </Route>
          </Routes>
        </Container>
      </div>
    </BrowserRouter>
  )
}

export default App
