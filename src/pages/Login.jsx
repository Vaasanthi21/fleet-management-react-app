import React, { useEffect, useRef, useState, useContext } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { AuthContext } from '../App.jsx';
import './Login.css'; 

export default function Login() {
  const emailRef = useRef(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { setIsAuthenticated } = useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    emailRef.current?.focus();
  }, []);

  const handleLogin = () => {
    const validEmail = 'admin@gmail.com';
    const validPass = 'admin1234';

    const trimmedEmail = email.trim();
    const trimmedPass = password.trim();

    if (trimmedEmail === validEmail && trimmedPass === validPass) {
      alert('Login success');
      setIsAuthenticated(true);
      const redirectTo = location.state?.from?.pathname || '/admin';
      navigate(redirectTo, { replace: true });
    } else {
      alert('Wrong email or password');
    }
  };

  return (
    <div className="login-container">
      <form className="login-form" onSubmit={(e) => e.preventDefault()}>
        <h2>Fleet Login</h2>
        <input
          ref={emailRef}
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button type="submit" onClick={handleLogin}>
          Login
        </button>
      </form>
    </div>
  );
}
