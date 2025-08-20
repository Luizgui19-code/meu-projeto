import React, { useState } from 'react';
import FormularioProntuario from '../components/FormularioProntuario';
import TabelaProntuario from '../components/TabelaProntuario';
import { supabase } from '../supabaseClient';

function DiagnosticoAvaliacao({ prontuarios }) {
  // Agrupa por hipótese diagnóstica e contabiliza o número de prontuários
  const stats = {};
  prontuarios.forEach(p => {
    const diag = p.hipotese_diagnostica || 'Não informado';
    stats[diag] = (stats[diag] || 0) + 1;
  });
  return (
    <div className="stat-card" style={{ flexDirection: 'column', alignItems: 'flex-start', marginTop: '2rem' }}>
      <h3 style={{ marginBottom: '1rem' }}>Diagnósticos (Hipóteses) e Frequência</h3>
      <table style={{ width: '100%' }}>
        <thead>
          <tr>
            <th>Hipótese Diagnóstica</th>
            <th>Quantidade de Prontuários</th>
          </tr>
        </thead>
        <tbody>
          {Object.entries(stats).map(([diag, freq]) => (
            <tr key={diag}>
              <td>{diag}</td>
              <td>{freq}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function Dashboard({ user }) {
  const [tab, setTab] = useState('inicio');
  const [prontuarios, setProntuarios] = useState([]);

  // Busca os prontuários do usuário para avaliação
  React.useEffect(() => {
    if (!user) return;
    (async () => {
      const { data, error } = await supabase
        .from('prontuarios')
        .select('*')
        .eq('user_id', user.id);
      if (!error && data) setProntuarios(data);
    })();
  }, [user]);

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <h2>Bem-vindo, {user.email}</h2>
        <div className="dashboard-tabs">
          <button className={`btn btn-primary${tab === 'prontuarios' ? ' active' : ''}`} onClick={() => setTab('prontuarios')}>Prontuários</button>
          <button className={`btn btn-primary${tab === 'atendimento' ? ' active' : ''}`} onClick={() => setTab('atendimento')}>Atendimento</button>
          <button className={`btn btn-primary${tab === 'avaliacao' ? ' active' : ''}`} onClick={() => setTab('avaliacao')}>Avaliação</button>
        </div>
      </div>
      <div className="dashboard-content">
        {tab === 'prontuarios' && (
          <div className="records-list">
            <TabelaProntuario user={user} />
          </div>
        )}
        {tab === 'atendimento' && (
          <div className="record-form">
            <FormularioProntuario user={user} onSuccess={() => setTab('prontuarios')} />
          </div>
        )}
        {tab === 'avaliacao' && (
          <DiagnosticoAvaliacao prontuarios={prontuarios} />
        )}
      </div>
    </div>
  );
}
