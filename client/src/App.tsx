import { useState } from 'react';
import { Routes, Route, useNavigate } from 'react-router';

import { Landing } from './pages/Landing';
import { Login } from './pages/Login';
import { Signup } from './pages/Signup';

import type { User } from './types/user';

export default function App() {
  const [user, setUser] = useState<User | null>(null);

  const navigate = useNavigate();

  const handleLoginSuccess = (user: User) => {
    setUser(user);
    navigate('/');
  };

  return (
    <Routes>
      <Route path="/" element={<Landing user={user} />} />

      <Route path="/login" element={<Login onLoginSuccess={handleLoginSuccess} />} />

      <Route path="/signup" element={<Signup />} />

      <Route path="*" element={<h1>404 - Page not found</h1>} />
    </Routes>
  );
}
