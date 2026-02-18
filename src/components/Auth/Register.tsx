import { useState, FormEvent } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { api } from '../../services/api';
import './Login.css'; 

export function Register() {
  const [username, setUserName] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleRegister = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      await api.post('/api/v1/auth/register', { 
        username, 
        password, 
        role: 'USER' 
      });

      alert('Conta criada com sucesso! Faça login.');
      navigate('/login');
    } catch (error: any) {
      console.error(error);
      if (error.response?.status === 403) {
        alert('Erro: Talvez já exista um Admin ou você não tem permissão.');
      } else {
        alert('Erro ao criar conta. Verifique os dados.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-wrapper">
      <div className="login-box">
        <div className="login-header">
          <i className="fas fa-user-plus fa-3x"></i>
          <h1>Criar Conta</h1>
          <p>Junte-se ao EazyVagas</p>
        </div>
        
        <form onSubmit={handleRegister}>
          <div className="input-box">
            <i className="fas fa-user"></i>
            <input 
              type="text" 
              placeholder="Usuario" 
              value={username}
              onChange={e => setUserName(e.target.value)}
              required 
            />
          </div>


          <div className="input-box">
            <i className="fas fa-lock"></i>
            <input 
              type="password" 
              placeholder="Crie uma Senha" 
              value={password}
              onChange={e => setPassword(e.target.value)}
              required 
            />
          </div>

          <button type="submit" className="btn-login" disabled={loading}>
            {loading ? 'Criando...' : 'CADASTRAR'}
          </button>

          <div className="footer-text">
            Já tem uma conta? 
            <Link to="/login">Fazer Login</Link>
          </div>
        </form>
      </div>
    </div>
  );
}