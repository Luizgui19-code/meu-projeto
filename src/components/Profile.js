import React, { useState, useEffect } from 'react';
import { supabase } from '../supabaseClient';

export default function Profile({ user }) {
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState(user.email || '');
  const [pacientes, setPacientes] = useState(0);
  const [editando, setEditando] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    async function fetchInfo() {
      setLoading(true);
      // Busca perfil do usuário
      const { data: perfil } = await supabase
        .from('medicos')
        .select('nome')
        .eq('id', user.id)
        .single();
      if (perfil && perfil.nome) setNome(perfil.nome);
      // Busca quantidade de pacientes atendidos
      const { count } = await supabase
        .from('prontuarios')
        .select('id', { count: 'exact', head: true })
        .eq('user_id', user.id);
      setPacientes(count || 0);
      setLoading(false);
    }
    fetchInfo();
  }, [user]);

  async function handleSave(e) {
    e.preventDefault();
    setLoading(true);
    // Atualiza nome no perfil
    const { error: perfilError } = await supabase
      .from('medicos')
      .update({ nome })
      .eq('id', user.id);
    // Atualiza email no auth
    let emailError = null;
    if (email !== user.email) {
      const { error } = await supabase.auth.updateUser({ email });
      emailError = error;
    }
    setLoading(false);
    if (perfilError || emailError) {
      let msg = 'Erro ao salvar alterações.';
      if (perfilError) msg += `\nPerfil: ${perfilError.message}`;
      if (emailError) msg += `\nEmail: ${emailError.message}`;
      setMessage(msg);
    } else {
      setMessage('Alterações salvas com sucesso!');
      setEditando(false);
    }
  }

  return (
    <div className="profile-card">
      {message && <div className={`message ${message.includes('sucesso') ? 'success' : 'error'}`}>{message}</div>}
      <form className="profile-form" onSubmit={handleSave}>
        <div className="input-group">
          <label htmlFor="userName">Nome</label>
          <input
            type="text"
            id="userName"
            value={nome}
            onChange={e => setNome(e.target.value)}
            disabled={!editando}
          />
        </div>
        <div className="input-group">
          <label htmlFor="userEmail">Email</label>
          <input
            type="email"
            id="userEmail"
            value={email}
            onChange={e => setEmail(e.target.value)}
            disabled={!editando}
          />
        </div>
        <div className="input-group">
          <label>Pacientes atendidos</label>
          <input type="number" value={pacientes} disabled />
        </div>
        <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem' }}>
          {!editando ? (
            <button type="button" className="btn btn-primary" onClick={() => setEditando(true)}>Editar</button>
          ) : (
            <>
              <button type="submit" className="btn btn-primary" disabled={loading}>Salvar</button>
              <button type="button" className="btn btn-secondary" onClick={() => setEditando(false)} disabled={loading}>Cancelar</button>
            </>
          )}
        </div>
      </form>
    </div>
  );
}
