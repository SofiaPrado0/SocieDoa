import { useNavigate } from 'react-router-dom';
import { Search, MapPin } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { Button } from '../../components/Button';
import { Card, CardHeader, CardBody } from '../../components/Card';
import { MOCK_PROJECTS } from '../../data/mockProjects';

export function CompanyDashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();

  return (
    <div className="container mt-4 mb-4">
      <div className="flex justify-between items-center mb-4 flex-wrap gap-2">
        <div>
          <h1 className="text-primary font-bold" style={{ fontSize: 'var(--font-size-2xl)' }}>Dashboard da Empresa</h1>
          <p className="text-muted">Bem-vindo(a), {user?.name}</p>
        </div>
        <Button onClick={() => navigate('/causas')} icon={<Search size={18} />}>
          Buscar Projetos e ONGs
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-4 mb-4" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))' }}>
        <Card>
          <CardHeader>
            <h3 className="font-bold">Resumo de Apoio</h3>
          </CardHeader>
          <CardBody className="flex justify-around text-center">
            <div>
              <p className="text-2xl font-bold text-primary">3</p>
              <p className="text-muted text-sm">Projetos Apoiados</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-secondary">R$ 15k</p>
              <p className="text-muted text-sm">Doações Realizadas</p>
            </div>
          </CardBody>
        </Card>

        <Card>
          <CardHeader>
            <h3 className="font-bold">Certificados Recentes</h3>
          </CardHeader>
          <CardBody>
             <p className="text-muted mb-2">Sua empresa recebeu 2 certificados de Parceiro Social.</p>
             <Button variant="outline" size="sm" onClick={() => navigate('/company/certificados')}>Ver Certificados</Button>
          </CardBody>
        </Card>
      </div>

      <h2 className="font-bold text-primary mb-2 mt-4" style={{ fontSize: 'var(--font-size-xl)' }}>
        Recomendações para o seu perfil
      </h2>
      <div className="grid gap-4" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))' }}>
        {MOCK_PROJECTS.slice(0, 2).map(project => (
          <Card key={project.id}>
            <img 
              src={project.image} 
              alt={project.title} 
              style={{ width: '100%', height: '160px', objectFit: 'cover', borderTopLeftRadius: 'var(--radius)', borderTopRightRadius: 'var(--radius)' }} 
            />
            <CardBody>
              <div className="flex justify-between items-start mb-2">
                <span className={project.category === 'Educação' ? "bg-secondary text-white text-xs px-2 py-1 rounded font-bold" : "bg-primary text-white text-xs px-2 py-1 rounded font-bold"}>
                  {project.category}
                </span>
              </div>
              <h4 className="font-bold text-lg mb-1">{project.title}</h4>
              <p className="text-sm text-muted mb-2">{project.ngo}</p>
              <div className="flex items-center gap-1 text-sm text-muted mb-3">
                <MapPin size={16} /> {project.location}
              </div>
              <Button fullWidth onClick={() => navigate(`/projeto/${project.id}`)}>Ver Detalhes</Button>
            </CardBody>
          </Card>
        ))}
      </div>
    </div>
  );
}
