import { supabase } from '../supabaseClient';
import { useState } from 'react';

export default function Cadastro() {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');

  const handleSignup = async (e) => {
    e.preventDefault();

    const { data, error } = await supabase.auth.signUp({
      email,
      password: senha
    });

    if (error) {
      alert('Erro ao cadastrar: ' + error.message);
    } else {
      // data.user.id é o UUID gerado automaticamente pelo Supabase
      console.log('Usuário cadastrado:', data.user.id);
      alert('Cadastro realizado com sucesso! Verifique seu e-mail.');
    }
  };

  return (
    <form onSubmit={handleSignup}>
      <input type="email" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} />
      <input type="password" placeholder="Senha" value={senha} onChange={e => setSenha(e.target.value)} />
      <button type="submit">Cadastrar</button>
    </form>
  );
}
