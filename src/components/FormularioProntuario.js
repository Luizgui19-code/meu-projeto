import React, { useState } from 'react';
import { supabase } from '../supabaseClient';

export default function FormularioProntuario({ user, onSuccess }) {
  const [nome, setNome] = useState('');
  const [idade, setIdade] = useState('');
  const [dataNascimento, setDataNascimento] = useState('');
  const [data_atendimento, setDataAtendimento] = useState('');
  const [horario_inicio, setHorarioInicio] = useState('');
  const [horario_fim, setHorarioFim] = useState('');
  const [alergias, setAlergias] = useState('');
  const [queixaPrincipal, setQueixaPrincipal] = useState('');
  const [hda, setHda] = useState('');
  const [exameFisico, setExameFisico] = useState('');
  const [hipoteseDiagnostica, setHipoteseDiagnostica] = useState('');
  const [conduta, setConduta] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!user) {
      alert('Você precisa estar logado para salvar um prontuário');
      return;
    }

    // Inserção no Supabase usando o user.id do login
    const { error } = await supabase.from('prontuarios').insert([{
      user_id: user.id, // campo correto da foreign key
      nome_paciente: nome,
      idade,
      data_nascimento: dataNascimento,
      data_atendimento,
      horario_inicio,
      horario_fim,
      alergias,
      queixa_principal: queixaPrincipal,
      historia_doenca_atual: hda,
      exame_fisico: exameFisico,
      hipotese_diagnostica: hipoteseDiagnostica,
      conduta
    }]);

    if (error) {
      console.error('Erro ao salvar:', error.message);
      alert('Erro ao salvar: ' + error.message);
    } else {
      alert('Prontuário salvo com sucesso!');
      // Limpar campos
      setNome(''); setIdade(''); setDataNascimento('');
      setAlergias(''); setQueixaPrincipal('');
      setHda(''); setExameFisico(''); setHipoteseDiagnostica(''); setConduta('');
      if (onSuccess) onSuccess(); // Atualiza tabela no componente pai
    }
  };

  return (
    <form onSubmit={handleSubmit} className="record-form">
      <div className="input-group"><label>Nome do paciente</label><input type="text" value={nome} onChange={e => setNome(e.target.value)} required /></div>
      <div className="input-group"><label>Idade</label><input type="number" value={idade} onChange={e => setIdade(e.target.value)} required /></div>
      <div className="input-group"><label>Data de Nascimento</label><input type="date" value={dataNascimento} onChange={e => setDataNascimento(e.target.value)} required /></div>
      <div className="input-group"><label>Data do Atendimento</label><input type="date" value={data_atendimento} onChange={e => setDataAtendimento(e.target.value)} required /></div>
      <div className="input-group"><label>Horário de Início</label><input type="time" value={horario_inicio} onChange={e => setHorarioInicio(e.target.value)} required /></div>
      <div className="input-group"><label>Horário de Fim</label><input type="time" value={horario_fim} onChange={e => setHorarioFim(e.target.value)} required /></div>
      <div className="input-group"><label>Alergias</label><textarea value={alergias} onChange={e => setAlergias(e.target.value)} /></div>
      <div className="input-group"><label>Queixa Principal</label><textarea value={queixaPrincipal} onChange={e => setQueixaPrincipal(e.target.value)} /></div>
      <div className="input-group"><label>História da Doença Atual</label><textarea value={hda} onChange={e => setHda(e.target.value)} /></div>
      <div className="input-group"><label>Exame Físico</label><textarea value={exameFisico} onChange={e => setExameFisico(e.target.value)} /></div>
      <div className="input-group"><label>Hipótese Diagnóstica</label><textarea value={hipoteseDiagnostica} onChange={e => setHipoteseDiagnostica(e.target.value)} /></div>
      <div className="input-group"><label>Conduta</label><textarea value={conduta} onChange={e => setConduta(e.target.value)} /></div>
      <div style={{ gridColumn: '1/-1', textAlign: 'right', marginTop: '1.5rem' }}>
        <button type="submit" className="btn btn-primary">Salvar Prontuário</button>
      </div>
    </form>
  );
}
