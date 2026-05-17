
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { PlusCircle, Edit, CheckCircle, Clock, ChevronDown, ChevronUp, Building } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { Button } from '../../components/Button';
import { Card, CardHeader, CardBody } from '../../components/Card';

export function NGODashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [expandedProject, setExpandedProject] = useState<number | null>(null);

  const toggleExpand = (id: number) => {
    setExpandedProject(prev => prev === id ? null : id);
  };

  return (
    <div className="container mt-4 mb-4">
      <div className="flex justify-between items-center mb-4">
        <div>
          <h1 className="text-primary font-bold" style={{ fontSize: 'var(--font-size-2xl)' }}>Dashboard da ONG</h1>
          <p className="text-muted">Bem-vindo, {user?.name}</p>
        </div>
        <Button onClick={() => navigate('/ngo/novo-projeto')} icon={<PlusCircle size={18} />}>
          Novo Projeto
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-4 mb-4" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))' }}>
        <Card>
          <CardHeader className="flex justify-between items-center">
            <h3 className="font-bold">Status do Cadastro</h3>
            <span className="flex items-center gap-1 text-success font-semibold">
              <CheckCircle size={16} /> Aprovado
            </span>
          </CardHeader>
          <CardBody>
            <p className="text-muted mb-2">Seu perfil está visível para todas as empresas parceiras.</p>
            <Button variant="outline" size="sm" icon={<Edit size={16} />} onClick={() => navigate('/perfil')}>
              Editar Perfil
            </Button>
          </CardBody>
        </Card>

        <Card>
          <CardHeader>
            <h3 className="font-bold">Resumo Institucional</h3>
          </CardHeader>
          <CardBody>
            <p className="mb-1"><strong>Área de atuação:</strong> Assistência Social</p>
            <p className="mb-1"><strong>Localização:</strong> São Paulo, SP</p>
            <p><strong>Projetos Ativos:</strong> 2</p>
          </CardBody>
        </Card>
      </div>

      <h2 className="font-bold text-primary mb-2" style={{ fontSize: 'var(--font-size-xl)' }}>Meus Projetos</h2>
      <div className="grid gap-2">
        <Card>
          <CardBody>
            <div className="flex justify-between items-center">
              <div>
                <h4 className="font-bold text-primary">Campanha do Agasalho 2026</h4>
                <p className="text-muted" style={{ fontSize: 'var(--font-size-sm)' }}>Recurso Necessário: Material</p>
              </div>
              <div className="flex gap-1 items-center">
                <span className="flex items-center gap-1 text-warning font-semibold" style={{ fontSize: 'var(--font-size-sm)', marginRight: '1rem' }}>
                  <Clock size={16} /> 2 empresas interessadas
                </span>
                <Button variant="outline" size="sm" onClick={() => toggleExpand(1)} icon={expandedProject === 1 ? <ChevronUp size={16} /> : <ChevronDown size={16} />}>
                  {expandedProject === 1 ? 'Ocultar Detalhes' : 'Ver Detalhes'}
                </Button>
              </div>
            </div>
            
            {expandedProject === 1 && (
              <div className="mt-4 pt-4 border-t border-border animate-fade-in">
                <h5 className="font-bold mb-2">Descrição</h5>
                <p className="text-muted text-sm mb-4">Com o inverno se aproximando, buscamos arrecadar casacos, cobertores e roupas de frio para distribuir entre as populações em situação de rua do centro da cidade.</p>
                
                <h5 className="font-bold mb-2 flex items-center gap-1"><Building size={16}/> Empresas Interessadas</h5>
                <ul className="text-sm bg-background p-3 rounded border border-border">
                  <li className="flex justify-between border-b border-border pb-2 mb-2">
                    <span className="font-semibold">Tech Solutions S/A</span>
                    <span className="text-muted">Aguardando Contato</span>
                  </li>
                  <li className="flex justify-between">
                    <span className="font-semibold">Logística Global</span>
                    <span className="text-success font-semibold">Doação Agendada</span>
                  </li>
                </ul>
              </div>
            )}
          </CardBody>
        </Card>

        <Card>
          <CardBody>
            <div className="flex justify-between items-center">
              <div>
                <h4 className="font-bold text-primary">Reforma do Refeitório Solidário</h4>
                <p className="text-muted" style={{ fontSize: 'var(--font-size-sm)' }}>Recurso Necessário: Monetário (R$ 15.000)</p>
              </div>
              <div className="flex gap-1 items-center">
                 <span className="text-muted" style={{ fontSize: 'var(--font-size-sm)', marginRight: '1rem' }}>
                  Nenhum interesse ainda
                </span>
                <Button variant="outline" size="sm" onClick={() => toggleExpand(2)} icon={expandedProject === 2 ? <ChevronUp size={16} /> : <ChevronDown size={16} />}>
                  {expandedProject === 2 ? 'Ocultar Detalhes' : 'Ver Detalhes'}
                </Button>
              </div>
            </div>

            {expandedProject === 2 && (
              <div className="mt-4 pt-4 border-t border-border animate-fade-in">
                <h5 className="font-bold mb-2">Descrição</h5>
                <p className="text-muted text-sm mb-4">Projeto voltado para a reforma estrutural e melhoria das condições sanitárias do refeitório que alimenta 200 pessoas diariamente.</p>
                
                <h5 className="font-bold mb-2 flex items-center gap-1"><Building size={16}/> Empresas Interessadas</h5>
                <p className="text-sm text-muted bg-background p-3 rounded border border-border">
                  Nenhuma empresa registrou interesse neste projeto até o momento.
                </p>
              </div>
            )}
          </CardBody>
        </Card>
      </div>
    </div>
  );
}
