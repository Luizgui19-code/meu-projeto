// src/App.js
import React, { useState, useEffect } from 'react';
import './styles.css';
import Login from './components/Login';
import Cadastro from './components/Cadastro';
import FormularioProntuario from './components/FormularioProntuario';
import TabelaProntuario from './components/TabelaProntuario';
import Dashboard from './pages/Dashboard';
import Profile from './components/Profile';
import { supabase } from './supabaseClient';

function App() {
  const [user, setUser] = useState(null);
  const [tab, setTab] = useState('dashboard');

  useEffect(() => {
    // Pega a sessão atual
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
    });

    // Listener de mudanças na autenticação
    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => listener.subscription.unsubscribe();
  }, []);

  if (!user) {
    return (
      <div className="container">
        <header className="header">
          <div className="header-content">
            <h1 className="logo">
              <span className="logo-icon">🏥</span>
              MedRecord
            </h1>
          </div>
        </header>
        <div className="auth-container">
          <div className="auth-card">
            <div className="auth-header">
              <h2>Sistema de Prontuários Médicos</h2>
              <p>Faça login ou cadastre-se para acessar o sistema</p>
            </div>
            <Login />
            <Cadastro />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <header className="header">
        <div className="header-content">
          <h1 className="logo">
            <span className="logo-icon">🏥</span>
            MedRecord
          </h1>
          <nav className="nav">
            <button className={`nav-btn${tab==='dashboard'?' active':''}`} onClick={()=>setTab('dashboard')}>Dashboard</button>
            <button className={`nav-btn${tab==='records'?' active':''}`} onClick={()=>setTab('records')}>Prontuários</button>
            {/* <button className={`nav-btn${tab==='profile'?' active':''}`} onClick={()=>setTab('profile')}>Perfil</button> */}
            <button className="logout-btn" onClick={()=>supabase.auth.signOut()}>Sair</button>
          </nav>
        </div>
      </header>
      <main className="main-content">
        <div className={`tab-content${tab==='dashboard'?' active':''}`} id="dashboard">
          <Dashboard user={user} />
        </div>
        <div className={`tab-content${tab==='records'?' active':''}`} id="records">
          <div className="records-header">
            <h2>Prontuários Médicos</h2>
          </div>
          <FormularioProntuario user={user} onSuccess={() => {}} />
          <TabelaProntuario user={user} />
        </div>
        <div className={`tab-content${tab==='profile'?' active':''}`} id="profile">
          <div className="profile-header">
            <h2>Perfil do Médico</h2>
          </div>
          <Profile user={user} />
        </div>
      </main>
    </div>
  );
}

export default App;
