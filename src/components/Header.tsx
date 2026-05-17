
import { Link, useNavigate } from 'react-router-dom';
import { HeartHandshake, Menu } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { Button } from './Button';
import styles from './Header.module.css';

export function Header() {
  const { role, logout, user } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <Link to="/" className={styles.logo}>
          <HeartHandshake size={28} className="text-secondary" />
          Socie<span>Doa</span>
        </Link>

        <nav className={styles.nav}>
          {role === 'GUEST' && (
            <>
              <Link to="/" className={styles.navLink}>Início</Link>
              <Link to="/causas" className={styles.navLink}>Ver Causas</Link>
            </>
          )}

          {role === 'NGO' && (
            <>
              <Link to="/ngo/dashboard" className={styles.navLink}>Dashboard</Link>
              <Link to="/ngo/projetos" className={styles.navLink}>Meus Projetos</Link>
              <Link to="/ngo/notificacoes" className={styles.navLink}>Notificações</Link>
            </>
          )}

          {role === 'COMPANY' && (
            <>
              <Link to="/company/dashboard" className={styles.navLink}>Dashboard</Link>
              <Link to="/causas" className={styles.navLink}>Buscar ONGs</Link>
              <Link to="/company/certificados" className={styles.navLink}>Certificados</Link>
            </>
          )}
        </nav>

        <div className={styles.authButtons}>
          {role === 'GUEST' ? (
            <div className="flex gap-2 items-center">
              <Button variant="ghost" onClick={() => navigate('/login')}>Entrar</Button>
              <Button variant="outline" onClick={() => navigate('/cadastro-ong')}>Sou ONG</Button>
              <Button variant="primary" onClick={() => navigate('/cadastro-empresa')}>Sou Empresa</Button>
            </div>
          ) : (
            <>
              <span className="text-muted font-semibold" style={{marginRight: '1rem'}}>{user?.name}</span>
              <Button variant="outline" onClick={() => navigate('/perfil')}>Meu Perfil</Button>
              <Button variant="ghost" onClick={handleLogout}>Sair</Button>
            </>
          )}
        </div>

        <button className={styles.mobileMenuBtn}>
          <Menu size={24} />
        </button>
      </div>
    </header>
  );
}
