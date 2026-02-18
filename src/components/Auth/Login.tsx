import { useState, FormEvent } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { api } from '../../services/api';
import './Login.css';

export function Login() {
  const [username, setUserName] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await api.post('/api/v1/auth/login', { username, password });
      
      localStorage.setItem('@EazyVagas:token', response.data.token);
      localStorage.setItem('@EazyVagas:name', username);
      //localStorage.setItem('@EazyVagas:name', response.data.name);
      api.defaults.headers.common['Authorization'] = `Bearer ${response.data.token}`;
      
      navigate('/vagas');
    } catch (error) {
      alert('Credenciais inválidas!');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-wrapper">
      <div className="login-box">
        <div className="login-header">
          <i className="fas fa-cubes fa-3x"></i>
          <h1>Gerenciador de Propostas de Emprego</h1>
          <p>Bem-vindo de volta!</p>
        </div>
        <form onSubmit={handleLogin}>
          <div className="input-box">
            <i className="fas fa-envelope"></i>
            <input 
              type="text" 
              placeholder="Seu Usuario" 
              value={username}
              onChange={e => setUserName(e.target.value)}
              required 
            />
          </div>
          <div className="input-box">
            <i className="fas fa-lock"></i>
            <input 
              type="password" 
              placeholder="Sua Senha" 
              value={password}
              onChange={e => setPassword(e.target.value)}
              required 
            />
          </div>
          
          <button type="submit" className="btn-login" disabled={loading}>
            {loading ? 'Acessando...' : 'ENTRAR'}
          </button>

          <div className="footer-text">
            Não tem uma conta? 
            <Link to="/register">Cadastre-se</Link>
          </div>
        </form>
      </div>
    </div>
  );
}