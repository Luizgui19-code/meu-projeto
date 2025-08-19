
import React, { useState } from 'react';
import { supabase } from '../supabaseClient';
import Cadastro from './Cadastro';

export default function Login({ onLogin }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showCadastro, setShowCadastro] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password
    });
    setLoading(false);
    if (error) {
      alert('Erro ao logar: ' + error.message);
    } else if (data.user) {
      // O App.js já atualiza o usuário via listener do Supabase
    }
  };

  if (showCadastro) {
    return <Cadastro onCadastro={() => setShowCadastro(false)} />;
  }

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-header">
          <h2>Login</h2>
          <p>Entre com suas credenciais para acessar a plataforma.</p>
        </div>
        <form onSubmit={handleLogin} className="auth-form">
          <div className="input-group">
            <label>Email</label>
            <input type="email" value={email} onChange={e => setEmail(e.target.value)} required />
          </div>
          <div className="input-group">
            <label>Senha</label>
            <input type="password" value={password} onChange={e => setPassword(e.target.value)} required />
          </div>
          <div className="auth-buttons">
            <button type="submit" className="btn btn-primary" disabled={loading}>Login</button>
            <button type="button" className="btn btn-secondary" onClick={() => setShowCadastro(true)}>Cadastrar</button>
          </div>
        </form>
      </div>
    </div>
  );
}
