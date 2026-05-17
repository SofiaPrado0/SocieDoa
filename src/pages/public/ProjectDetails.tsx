import { useParams, useNavigate } from 'react-router-dom';
import { MapPin, Target } from 'lucide-react';
import { Button } from '../../components/Button';
import { Card, CardHeader, CardBody } from '../../components/Card';
import { useAuth } from '../../context/AuthContext';
import { MOCK_PROJECTS } from '../../data/mockProjects';

export function ProjectDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { role } = useAuth();

  const project = MOCK_PROJECTS.find(p => p.id === Number(id));

  if (!project) {
    return <div className="container mt-4 text-center"><h2>Projeto não encontrado</h2></div>;
  }

  return (
    <div className="container mt-4 mb-4">
      <Button variant="ghost" onClick={() => navigate(-1)} className="mb-2">
        &larr; Voltar
      </Button>

      <div className="grid gap-4" style={{ gridTemplateColumns: '2fr 1fr' }}>
        <div className="flex flex-col gap-4">
          <Card>
            <img
              src={project.image}
              alt={project.title}
              style={{ width: '100%', height: '300px', objectFit: 'cover', borderTopLeftRadius: 'var(--radius)', borderTopRightRadius: 'var(--radius)' }}
            />
            <CardBody>
              <div className="flex justify-between items-start mb-2">
                <span className="bg-primary text-white text-xs px-2 py-1 rounded font-bold">{project.category}</span>
              </div>

              <h1 className="font-bold text-primary mb-1" style={{ fontSize: 'var(--font-size-3xl)' }}>{project.title}</h1>
              <p className="text-muted flex items-center gap-1 font-semibold mb-4"><MapPin size={18} /> {project.location}</p>

              <h3 className="font-bold mb-2">Sobre o Projeto</h3>
              <p className="mb-4 text-muted leading-relaxed">{project.description}</p>

              <h3 className="font-bold mb-2">A Instituição</h3>
              <p className="text-primary font-bold mb-1">{project.ngo}</p>
              <p className="text-muted leading-relaxed">{project.ngoDescription}</p>
            </CardBody>
          </Card>
        </div>

        <div className="flex flex-col gap-4">
          <Card>
            <CardHeader>
              <h3 className="font-bold">Apoie esta Causa</h3>
            </CardHeader>
            <CardBody>
              <div className="bg-background p-3 rounded-md mb-4 border border-border">
                <p className="flex items-center gap-2 mb-2 font-semibold text-primary"><Target size={18} /> Recurso Necessário</p>
                <p className="text-muted mb-1">Tipo: <strong>{project.resource}</strong></p>
                <p className="text-muted">Meta: <strong>{project.meta}</strong></p>
              </div>

              {role === 'COMPANY' ? (
                <div className="grid gap-2">
                  {project.resource === 'Monetário' && (
                    <Button variant="secondary" fullWidth onClick={() => navigate(`/doacao/${project.id}`)}>
                      Fazer Doação Financeira
                    </Button>
                  )}
                  {project.resource === 'Material' && (
                    <Button variant="secondary" fullWidth onClick={() => navigate(`/doacao-material/${project.id}`)}>
                      Fazer Doação de Materiais
                    </Button>
                  )}
                  {project.resource === 'Voluntariado' && (
                    <Button fullWidth onClick={() => navigate(`/interesse/${project.id}`)}>
                      Manifestar Interesse
                    </Button>
                  )}
                </div>
              ) : (
                <div className="text-center p-3 bg-background rounded-md text-sm text-muted">
                  <p>Entre como <strong>Empresa</strong> para apoiar este projeto.</p>
                  <Button variant="outline" size="sm" className="mt-2" fullWidth onClick={() => navigate('/login')}>
                    Fazer Login
                  </Button>
                </div>
              )}
            </CardBody>
          </Card>
        </div>
      </div>
    </div>
  );
}
