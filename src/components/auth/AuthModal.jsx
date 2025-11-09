import React from 'react';
import LoginForm from './LoginForm';
import SignupForm from './SignupForm';
import SocialAuthButtons from './SocialAuthButtons';

export default function AuthModal({ isOpen, onClose, mode, onModeChange }) {
  if (!isOpen) return null;

  function handleLogin(data){
    console.log('login:', data);
    alert('Logged in (demo)');
    onClose();
  }
  function handleSignup(data){
    console.log('signup:', data);
    alert('Signed up (demo)');
    onClose();
  }

  return (
    <div className="modal active" onClick={(ev)=>{ if (ev.target.className.includes('modal')) onClose(); }}>
      <div className="modal-content">
        <button className="modal-close" onClick={onClose}><i className="fas fa-times" /></button>
        <div className="auth-form">
          <h2>{mode === 'login' ? 'Welcome Back' : 'Create Account'}</h2>
          {mode === 'login' ? <LoginForm onSubmit={handleLogin} /> : <SignupForm onSubmit={handleSignup} />}
          <SocialAuthButtons />
          <p className="auth-switch" style={{marginTop:12}}>
            {mode === 'login' ? "Don't have an account? " : 'Already have an account? '}
            <a href="#" onClick={(e)=>{e.preventDefault(); onModeChange(mode === 'login' ? 'signup' : 'login');}}>
              {mode === 'login' ? 'Sign up' : 'Login'}
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
