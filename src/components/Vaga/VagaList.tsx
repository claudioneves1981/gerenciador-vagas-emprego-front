import { useEffect, useState, FormEvent } from 'react';
import { MainLayout } from '../Layout/MainLayout';
import { api } from '../../services/api';
import './Vaga.css'; 
interface Vagas {
  id?: number; 
  empresa: string; 
  vaga: string;
  situacao: string; 
  origem: string; 
  interesse: string;
  salario: number;
  contrato: string;
  tipo: string;
  beneficios: string;
  inscricao?: string;
  observacoes: string;
}

export function VagasList() {
  const [vagas, setVagas] = useState<Vagas[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState<Vagas>({  
        empresa: '', 
        vaga: '', 
        situacao: 'OFERTA', 
        origem: '', 
        interesse: 'BAIXISSIMO',
        salario: 0,
        contrato: 'CLT',
        tipo: 'REMOTO',
        beneficios: '',
        observacoes: ''});
  const [isEditing, setIsEditing] = useState(false);

  const fetchCustomers = async (term = '') => {
    try {
      const res = await api.get('/api/v1/vagas/me');
      const lista = res.data.content || res.data;
      const items = (lista || []).map((c: any) => ({ 
        id: c.id, 
        empresa: c.empresa, 
        vaga: c.vaga, 
        situacao: c.situacao, 
        origem: c.origem, 
        interesse: c.interesse,
        salario: c.salario,
        contrato: c.contrato,
        tipo: c.tipo,
        beneficios: c.beneficios,
        inscricao: c.inscricao,
        observacoes: c.observacoes
       }));
      if (term) {
        const filtered = items.filter((c: any) => c.empresa.toLowerCase().includes(term.toLowerCase()));
        setVagas(filtered);
      } else {
        setVagas(items);
      }
    } catch (error) {
      console.error("Erro ao buscar vagas", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCustomers();
  }, []);

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const term = e.target.value;
    setSearchTerm(term);
    fetchCustomers(term);
  };

  const openModal = (vagas?: Vagas) => {
    if (vagas) {
      setFormData(vagas);
      setIsEditing(true);
    } else {
      setFormData({ 
        empresa: '', 
        vaga: '', 
        situacao: 'OFERTA', 
        origem: '', 
        interesse: 'BAIXISSIMO',
        salario: 0,
        contrato: 'CLT',
        tipo: 'REMOTO',
        beneficios: '',
        observacoes: ''});
      setIsEditing(false);
    }
    setIsModalOpen(true);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    try {
      if (isEditing && formData.id) {
        await api.put(`/api/v1/vagas/${formData.id}`, formData);
      } else {
        await api.post('/api/v1/vagas', formData);
      }
      setIsModalOpen(false);
      fetchCustomers(searchTerm); 
      alert('Salvo com sucesso!');
    } catch (error) {
      alert('Erro ao salvar vaga.');
    }
  };

  const handleDelete = async (id: number) => {
    if (confirm("Tem certeza que deseja excluir este vaga?")) {
      try {
        await api.delete(`/api/v1/vagas/${id}`);
        fetchCustomers(searchTerm);
      } catch (error) {
        alert('Erro ao excluir.');
      }
    }
  };

  return (
    <MainLayout title="Gerenciar Vagas">
      {/* BARRA DE AÇÕES */}
      <div className="actions-bar">
        <div className="search-box">
          <i className="fas fa-search"></i>
          <input 
            type="text" 
            placeholder="Buscar vagas para o usuario..." 
            value={searchTerm}
            onChange={handleSearch}
          />
        </div>
        <button className="btn-primary" onClick={() => openModal()}>
          <i className="fas fa-plus"></i> Nova Vaga
        </button>
      </div>

      {/* TABELA */}
      <div>
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Empresa</th>
              <th>Vaga</th>
              <th>Situação</th>
              <th>Origem</th>
              <th>Interesse</th>
              <th>Salário</th>
              <th>Contrato</th>
              <th>Tipo</th>
              <th>Beneficios</th>
              <th>Inscrição</th>
              <th>Observações</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td colSpan={5} style={{textAlign: 'center'}}>Carregando...</td></tr>
            ) : vagas.length === 0 ? (
              <tr><td colSpan={5} style={{textAlign: 'center'}}>Nenhuma vaga encontrada.</td></tr>
            ) : (
              vagas.map(vaga => (
                <tr key={vaga.id}>
                  <td>#{vaga.id}</td>
                  <td>{vaga.empresa}</td>
                  <td>{vaga.vaga}</td>
                  <td>{vaga.situacao}</td>
                  <td>{vaga.origem}</td>
                  <td>{vaga.interesse}</td>
                  <td>{vaga.salario}</td>
                  <td>{vaga.contrato}</td>
                  <td>{vaga.tipo}</td>
                  <td>{vaga.beneficios}</td>
                  <td>{vaga.inscricao}</td>
                  <td>{vaga.observacoes}</td>
                  <td style={{display: 'flex', gap: '8px'}}>
                    <button className="action-btn edit-btn" title="Editar vaga" onClick={() => openModal(vaga)}>
                      <i className="fas fa-edit"></i> Editar
                    </button>
                    <button className="action-btn delete-btn" title="Deletar vaga" onClick={() => handleDelete(vaga.id!)}>
                      <i className="fas fa-trash"></i> Deletar
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* MODAL */}
      {isModalOpen && (
        <div className="modal" style={{display: 'block'}}>
          <div className="modal-content">
            <div className="modal-header">
              <h2>{isEditing ? 'Editar Vaga' : 'Nova Vaga'}</h2>
              <span className="close" onClick={() => setIsModalOpen(false)}>&times;</span>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Empresa</label>
                <input 
                  type="text" 
                  required 
                  value={formData.empresa}
                  onChange={e => setFormData({...formData, empresa: e.target.value})}
                />
              </div>
              <div className="form-group">
                <label>Vaga</label>
                <input 
                  type="text" 
                  required 
                  value={formData.vaga}
                  onChange={e => setFormData({...formData, vaga: e.target.value})}
                />
              </div>
              <div className="form-group">
                <label>Situação</label>
                <select 
                  required 
                  value={formData.situacao || 'OFERTA'}
                  onChange={e => setFormData({...formData, situacao: e.target.value})}
                >
                  <option value="OFERTA">Oferta</option>
                  <option value="DESISTI">Desisti</option>
                  <option value="AGUARDANDO">Aguardando</option>
                  <option value="CONGELADA">Congelada</option>
                  <option value="ANDAMENTO">Andamento</option>
                  <option value="ELIMINADO">Eliminado</option>
                  <option value="INSCRITO">Inscrito</option>

                </select>
              </div>
              <div className="form-group">
                <label>Origem</label>
                <input 
                  type="text" 
                  required 
                  value={formData.origem}
                  onChange={e => setFormData({...formData, origem: e.target.value})}
                />
              </div>
              <div className="form-group">
                <label>Interesse</label>
                <select 
                  required 
                  value={formData.interesse || 'BAIXISSIMO'}
                  onChange={e => setFormData({...formData, interesse: e.target.value})}
                >
                  <option value="BAIXISSIMO">Baixissimo</option>
                  <option value="BAIXO">Baixo</option>
                  <option value="MEDIO">Medio</option>
                  <option value="ALTO">Alto</option>
                  <option value="ALTISSIMO">Altissimo</option>
                
                </select>
              </div>
              <div className="form-group">
                <label>Salário</label>
                <input type="number" step="0.01" value={formData.salario} onChange={e => setFormData({...formData, salario: parseFloat(e.target.value)})} required />
              </div>
              <div className="form-group">
                <label>Contrato</label>
                <select 
                  required 
                  value={formData.contrato || 'CLT'}
                  onChange={e => setFormData({...formData, contrato: e.target.value})}
                >
                  <option value="CLT">CLT</option>
                  <option value="PJ">Pessoa Jurídica</option>
                  <option value="FREELANCE">Freelance</option>
                  <option value="TEMPORARIO">Temporario</option>
                  <option value="ESTAGIO">Estágio</option>
                  <option value="TRAINEE">Trainee</option>
                  <option value="OUTROS">Outros</option>

                </select>
              </div>
              <div className="form-group">
                <label>Tipo</label>
                <select 
                  required 
                  value={formData.tipo || 'REMOTO'}
                  onChange={e => setFormData({...formData, tipo: e.target.value})}
                >
                  <option value="REMOTO">Remoto</option>
                  <option value="HIBRIDO">Hibrido</option>
                  <option value="PRESENCIAL">Presencial</option>

                </select>
              </div>
              <div className="form-group">
                <label>Beneficios</label>
                <input 
                  type="text" 
                  required 
                  value={formData.beneficios}
                  onChange={e => setFormData({...formData, beneficios: e.target.value})}
                />
                </div>
                <div className="form-group">
                <label>Observações</label>
                <input 
                  type="text" 
                  required 
                  value={formData.observacoes}
                  onChange={e => setFormData({...formData, observacoes: e.target.value})}
                />
              </div>
            


              <div className="modal-footer">
                <button type="button" className="btn-cancel" onClick={() => setIsModalOpen(false)}>Cancelar</button>
                <button type="submit" className="btn-save">Salvar</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </MainLayout>
  );
}