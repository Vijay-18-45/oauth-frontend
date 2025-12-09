
import { useEffect, useState } from 'react';
import axios from 'axios';

const BACKEND_URL = 'http://localhost:3000'; // change if your backend runs on a different port

function App() {
  const [user, setUser] = useState(null);
  const [loadingUser, setLoadingUser] = useState(true);

  // Fetch current user on load
  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await axios.get(`${BACKEND_URL}/api/me`, {
          withCredentials: true, // important for cookies/session
        });
        setUser(res.data.user);
        console.log('User from backend:', res.data.user);
      } catch (err) {
        console.error(err);
      } finally {
        setLoadingUser(false);
      }
    };

    fetchUser();
  }, []);

  const handleLogin = () => {
    window.location.href = `${BACKEND_URL}/auth/google`;
  };

  const handleLogout = () => {
    window.location.href = `${BACKEND_URL}/logout`;
  };

  if (loadingUser) {
    return (
      <div className="page">
        <div className="card">Loading...</div>
      </div>
    );
  }

  // Not logged in
  if (!user) {
    return (
      <div className="page">
        <div className="card">
          <h2 className="title">Sign in</h2>
          <p className="subtitle">Use your Google account to continue</p>

          <button className="google-btn" onClick={handleLogin}>
            <span className="google-icon">
              <svg viewBox="0 0 48 48">
                <path
                  fill="#EA4335"
                  d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.2C12.4 13.02 17.74 9.5 24 9.5z"
                />
                <path
                  fill="#4285F4"
                  d="M46.1 24.5c0-1.57-.15-3.08-.39-4.5H24v9.02h12.4c-.54 2.79-2.13 5.16-4.51 6.74l7.24 5.63C43.7 37.24 46.1 31.32 46.1 24.5z"
                />
                <path
                  fill="#FBBC05"
                  d="M10.54 28.58A14.5 14.5 0 0 1 9.5 24c0-1.6.28-3.15.78-4.58l-7.98-6.2A23.86 23.86 0 0 0 0 24c0 3.86.92 7.5 2.56 10.78l7.98-6.2z"
                />
                <path
                  fill="#34A853"
                  d="M24 47.5c6.48 0 11.93-2.13 15.9-5.79l-7.24-5.63C30.74 37.79 27.61 38.9 24 38.9c-6.26 0-11.6-3.52-14.46-8.58l-7.98 6.2C6.51 42.62 14.62 47.5 24 47.5z"
                />
                <path fill="none" d="M0 0h48v48H0z" />
              </svg>
            </span>
            <span>Continue with Google</span>
          </button>
        </div>
      </div>
    );
  }

  // Logged in
  return (
    <div className="page">
      <div className="card">
        <h2 className="title">Welcome, {user.displayName}</h2>

        {user.photos && user.photos[0] && (
          <img
            className="avatar"
            src={user.photos[0].value}
            alt="Profile"
            referrerPolicy="no-referrer"
            onError={(e) => {
              // hide the image if it fails to load
              e.currentTarget.style.display = 'none';
            }}
          />
        )}

        {user.emails && user.emails[0] && (
          <p className="subtitle">{user.emails[0].value}</p>
        )}

        <button className="logout-btn" onClick={handleLogout}>
          Logout
        </button>
      </div>
    </div>
  );
}

export default App;
