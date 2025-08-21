import { Link, useLocation } from 'react-router-dom'

export default function Navbar(){
  const token = localStorage.getItem('token');
  const { pathname } = useLocation();

  return (
    <nav className="nav">
      <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link to="/" className="font-bold text-lg">Rentelo e-KYC</Link>
        <div className="flex items-center gap-3 text-sm">
          {token ? (
            <>
              <Link to="/selfie" className="hover:underline">Selfie</Link>
              <Link to="/aadhaar-otp" className="hover:underline">Aadhaar OTP</Link>
              <button
                onClick={()=>{
                  localStorage.removeItem('token');
                  location.href='/';
                }}
                className="hover:underline"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              {pathname !== "/login" && (
                <Link to="/login" className="hover:underline">Login</Link>
              )}
              {pathname !== "/register" && (
                <Link to="/register" className="hover:underline">Register</Link>
              )}
            </>
          )}
        </div>
      </div>
    </nav>
  )
}
