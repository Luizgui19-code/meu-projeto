// src/components/TabelaProntuario.js
import React, { useEffect, useState } from 'react';
import { supabase } from '../supabaseClient';

export default function TabelaProntuario({ user }) {
  // Função para exportar os prontuários em formato CSV
  const exportToCSV = () => {
    const dataToExport = (searchResult !== null ? searchResult : prontuarios);
    if (!dataToExport.length) {
      alert('Nenhum prontuário para exportar.');
      return;
    }
    const headers = [
      'Nome', 'Idade', 'Data Nascimento', 'Data Atendimento', 'Horário Início', 'Horário Fim',
      'Alergias', 'Queixa Principal', 'HDA', 'Exame Físico', 'Hipótese Diagnóstica', 'Conduta'
    ];
    const rows = dataToExport.map(p => [
      p.nome_paciente,
      p.idade,
      p.data_nascimento,
      p.data_atendimento,
      p.horario_inicio,
      p.horario_fim,
      p.alergias,
      p.queixa_principal,
      p.historia_doenca_atual,
      p.exame_fisico,
      p.hipotese_diagnostica,
      p.conduta
    ]);
    let csvContent = '';
    csvContent += headers.join(';') + '\n';
    rows.forEach(row => {
      csvContent += row.map(val => (val ? String(val).replace(/;/g, ',') : '')).join(';') + '\n';
    });
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = 'prontuarios.csv';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };
  const [prontuarios, setProntuarios] = useState([]);
  const [search, setSearch] = useState('');
  const [searchResult, setSearchResult] = useState(null);
  const [editId, setEditId] = useState(null);
  const [editData, setEditData] = useState({});

  const fetchProntuarios = async () => {
    if (!user) return;
    const { data, error } = await supabase
      .from('prontuarios')
      .select('*')
      .eq('user_id', user.id);

    if (error) console.error(error);
    else setProntuarios(data);
  };

  const handleSearch = async () => {
    if (!user) return;
    if (!search.trim()) {
      setSearchResult(null);
      fetchProntuarios();
      return;
    }
    const { data, error } = await supabase
      .from('prontuarios')
      .select('*')
      .eq('user_id', user.id)
      .ilike('nome_paciente', `%${search}%`);
    if (error) {
      setSearchResult([]);
    } else {
      setSearchResult(data);
    }
  };
  const handleEditClick = (prontuario) => {
    setEditId(prontuario.id);
    setEditData({ ...prontuario });
  };

  const handleEditChange = (e) => {
    const { name, value } = e.target;
    setEditData(prev => ({ ...prev, [name]: value }));
  };

  const handleSaveEdit = async () => {
    const { error } = await supabase
      .from('prontuarios')
      .update(editData)
      .eq('id', editId);
    if (error) {
      alert('Erro ao salvar edição: ' + error.message);
    } else {
      setEditId(null);
      setEditData({});
      fetchProntuarios();
    }
  };

  const handleCancelEdit = () => {
    setEditId(null);
    setEditData({});
  };
  useEffect(() => { fetchProntuarios(); }, [user]);

  return (
    <div>
      <h3>Prontuários</h3>
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '1rem' }}>
        <button onClick={fetchProntuarios}>Atualizar</button>
        <input
          type="text"
          placeholder="Pesquisar paciente..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
        <button onClick={handleSearch}>Buscar</button>
        <button className="btn btn-secondary" onClick={exportToCSV}>Exportar Excel</button>
      </div>
      <div className="records-list" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1.5rem' }}>
        {(searchResult !== null ? searchResult : prontuarios).length === 0 ? (
          <div className="empty-state">0 pacientes encontrados</div>
        ) : (
          (searchResult !== null ? searchResult : prontuarios).map(p => (
            <div key={p.id} className="record-item" style={{ minWidth: 320, maxWidth: 500 }}>
              {editId === p.id ? (
                <form onSubmit={e => { e.preventDefault(); handleSaveEdit(); }} className="record-form" style={{ width: '100%' }}>
                  <div className="input-group"><label>Nome</label><input name="nome_paciente" value={editData.nome_paciente} onChange={handleEditChange} /></div>
                  <div className="input-group"><label>Idade</label><input name="idade" value={editData.idade} onChange={handleEditChange} /></div>
                  <div className="input-group"><label>Data Nascimento</label><input name="data_nascimento" value={editData.data_nascimento} onChange={handleEditChange} /></div>
                  <div className="input-group"><label>Data Atendimento</label><input name="data_atendimento" value={editData.data_atendimento} onChange={handleEditChange} /></div>
                  <div className="input-group"><label>Horário Início</label><input name="horario_inicio" value={editData.horario_inicio} onChange={handleEditChange} /></div>
                  <div className="input-group"><label>Horário Fim</label><input name="horario_fim" value={editData.horario_fim} onChange={handleEditChange} /></div>
                  <div className="input-group"><label>Alergias</label><input name="alergias" value={editData.alergias} onChange={handleEditChange} /></div>
                  <div className="input-group"><label>Queixa Principal</label><input name="queixa_principal" value={editData.queixa_principal} onChange={handleEditChange} /></div>
                  <div className="input-group"><label>HDA</label><input name="historia_doenca_atual" value={editData.historia_doenca_atual} onChange={handleEditChange} /></div>
                  <div className="input-group"><label>Exame Físico</label><input name="exame_fisico" value={editData.exame_fisico} onChange={handleEditChange} /></div>
                  <div className="input-group"><label>Hipótese</label><input name="hipotese_diagnostica" value={editData.hipotese_diagnostica} onChange={handleEditChange} /></div>
                  <div className="input-group"><label>Conduta</label><input name="conduta" value={editData.conduta} onChange={handleEditChange} /></div>
                  <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem', justifyContent: 'flex-end' }}>
                    <button type="submit" className="btn btn-primary">Salvar</button>
                    <button type="button" className="btn btn-secondary" onClick={handleCancelEdit}>Cancelar</button>
                  </div>
                </form>
              ) : (
                <div className="record-content">
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1.2rem' }}>
                    <div><strong>Nome:</strong> {p.nome_paciente}</div>
                    <div><strong>Idade:</strong> {p.idade}</div>
                    <div><strong>Data Nascimento:</strong> {p.data_nascimento}</div>
                    <div><strong>Data Atendimento:</strong> {p.data_atendimento}</div>
                    <div><strong>Horário Início:</strong> {p.horario_inicio}</div>
                    <div><strong>Horário Fim:</strong> {p.horario_fim}</div>
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1.2rem', marginTop: '1rem' }}>
                    <div><strong>Alergias:</strong> {p.alergias}</div>
                    <div><strong>Queixa:</strong> {p.queixa_principal}</div>
                    <div><strong>HDA:</strong> {p.historia_doenca_atual}</div>
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1.2rem', marginTop: '1rem' }}>
                    <div><strong>Exame Físico:</strong> {p.exame_fisico}</div>
                    <div><strong>Hipótese:</strong> {p.hipotese_diagnostica}</div>
                    <div><strong>Conduta:</strong> {p.conduta}</div>
                  </div>
                  <div style={{ marginTop: '1.5rem', textAlign: 'right' }}>
                    <button className="btn btn-primary" onClick={() => handleEditClick(p)}>Editar</button>
                  </div>
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}
