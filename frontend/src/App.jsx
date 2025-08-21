import { Routes, Route, Link } from 'react-router-dom'
import Navbar from './components/Navbar'
import Login from './pages/Login'
import Register from './pages/Register'
import AadhaarOtp from './pages/AadhaarOtp'
import Selfie from './pages/Selfie'
import Dashboard from './pages/Dashboard'

export default function App(){
  return (
    <>
      <Navbar />
      <main className="px-4">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/aadhaar-otp" element={<AadhaarOtp />} />
          <Route path="/selfie" element={<Selfie />} />
          <Route path="*" element={<div className="max-w-4xl mx-auto mt-8 card">Not found. <Link className="underline" to="/">Go home</Link></div>} />
        </Routes>
      </main>
    </>
  )
}