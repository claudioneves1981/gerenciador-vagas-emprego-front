import { useState, useRef, useEffect, type ReactNode } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { LogoutModal } from '../Auth/LogoutModal';
import './MainLayout.css'; 

interface MainLayoutProps {
  children: ReactNode;
  title: string;
}

export function MainLayout({ children, title }: MainLayoutProps) {
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const [userName, setUserName] = useState('');
  const [isOnline, setIsOnline] = useState(true);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const name = localStorage.getItem('@EazyVagas:name');
    setUserName(name || 'Usuário');
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setShowDropdown(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLogout = () => {
    setShowDropdown(false);
    setShowLogoutModal(true);
  };

  const confirmLogout = () => {
    localStorage.removeItem('@EazyVagas:token');
    localStorage.removeItem('@EazyVagas:name');
    setShowLogoutModal(false);
    navigate('/login');
  };

  const cancelLogout = () => {
    setShowLogoutModal(false);
  };

  return (
    <div className="container">
      <aside className="sidebar">
        <div className="logo">
          <i className="fas fa-cubes"></i>
          <h2>Gerenciador de Propostas de Emprego</h2>
        </div>
        <ul className="menu">
          <li className={location.pathname === '/vagas' ? 'active' : ''}>
            <Link to="/vagas"><i className="fas fa-users"></i> Vagas</Link>
          </li>
          <li className="logout-item">
            <a onClick={handleLogout} style={{cursor: 'pointer'}}>
              <i className="fas fa-sign-out-alt"></i> Sair
            </a>
          </li>
        </ul>
      </aside>

      <main className="main-content">
        <header>
          <div className="header-title">
            <h1>{title}</h1>
          </div>
          <div className="user-info">
            <div className="profile-card" ref={dropdownRef}>
              <div className="profile-container">
                <div className="avatar-wrapper">
                  <img 
                    src={`https://ui-avatars.com/api/?name=${userName}&background=2563eb&color=fff&bold=true&size=48`} 
                    alt="Perfil" 
                    className="avatar"
                  />
                  <span className={`status-badge ${isOnline ? 'online' : 'offline'}`}></span>
                </div>
                
                <div className="profile-details">
                  <h3 className="user-name">{userName}</h3>
                </div>

                <button 
                  className={`dropdown-toggle ${showDropdown ? 'active' : ''}`}
                  onClick={() => setShowDropdown(!showDropdown)}
                  title="Menu de opções"
                >
                  <i className="fas fa-ellipsis-v"></i>
                </button>
              </div>
              
              {showDropdown && (
                <div className="profile-dropdown-menu">
                  <div className="dropdown-header">
                    <div className="dropdown-user-info">
                      <img 
                        src={`https://ui-avatars.com/api/?name=${userName}&background=2563eb&color=fff&bold=true&size=32`} 
                        alt="Perfil"
                      />
                      <div>
                        <p className="dropdown-user-name">{userName}</p>
                      </div>
                    </div>
                  </div>

                  <div className="dropdown-divider"></div>
                  
                  <div className="dropdown-item">
                    <i className="fas fa-user-circle"></i>
                    <div className="dropdown-content">
                      <span className="dropdown-label">Perfil</span>
                      <p className="dropdown-description">Gerenciar informações</p>
                    </div>
                    <i className="fas fa-chevron-right"></i>
                  </div>
                  
                  <div className="dropdown-item">
                    <i className="fas fa-shield-alt"></i>
                    <div className="dropdown-content">
                      <span className="dropdown-label">Segurança</span>
                      <p className="dropdown-description">Alterar senha</p>
                    </div>
                    <i className="fas fa-chevron-right"></i>
                  </div>
                  
                  <div className="dropdown-item">
                    <i className="fas fa-cog"></i>
                    <div className="dropdown-content">
                      <span className="dropdown-label">Configurações</span>
                      <p className="dropdown-description">Preferências</p>
                    </div>
                    <i className="fas fa-chevron-right"></i>
                  </div>

                  <div className="dropdown-divider"></div>
                  
                  <div className="dropdown-item logout-item" onClick={handleLogout}>
                    <i className="fas fa-sign-out-alt"></i>
                    <div className="dropdown-content">
                      <span className="dropdown-label">Fazer Logout</span>
                      <p className="dropdown-description">Sair da conta</p>
                    </div>
                    <i className="fas fa-chevron-right"></i>
                  </div>
                </div>
              )}
            </div>
          </div>
        </header>
        
        {children}
      </main>

      <LogoutModal 
        isOpen={showLogoutModal} 
        onConfirm={confirmLogout} 
        onCancel={cancelLogout}
      />
    </div>
  );
}