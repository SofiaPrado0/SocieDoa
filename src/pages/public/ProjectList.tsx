import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, MapPin, Filter } from 'lucide-react';
import { Button } from '../../components/Button';
import { Input } from '../../components/Input';
import { Card, CardBody } from '../../components/Card';

import { MOCK_PROJECTS } from '../../data/mockProjects';

export function ProjectList() {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');

  const filteredProjects = MOCK_PROJECTS.filter(project => {
    const matchesSearch = project.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          project.ngo.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          project.category.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = categoryFilter === '' || project.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="container mt-4 mb-4">
      <div className="text-center mb-4">
        <h1 className="text-primary font-bold mb-1" style={{ fontSize: 'var(--font-size-3xl)' }}>Descubra Causas</h1>
        <p className="text-muted">Encontre projetos sociais alinhados aos valores da sua empresa e faça a diferença.</p>
      </div>

      <div className="bg-surface p-4 rounded-lg shadow-sm border border-border mb-4">
        <div className="grid gap-2" style={{ gridTemplateColumns: '1fr auto auto' }}>
          <Input 
            placeholder="Buscar por nome do projeto, ONG ou palavra-chave..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            icon={<Search size={18} />}
          />
          <Input as="select" value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)} options={[
            { value: '', label: 'Categoria (Todas)' },
            { value: 'Educação', label: 'Educação' },
            { value: 'Saúde', label: 'Saúde' },
            { value: 'Meio Ambiente', label: 'Meio Ambiente' },
            { value: 'Causa Animal', label: 'Causa Animal' },
            { value: 'Assistência Social', label: 'Assistência Social' }
          ]} />
          <Button variant="outline" icon={<Filter size={18} />}>Filtros Avançados</Button>
        </div>
      </div>

      <div className="grid gap-4" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))' }}>
        {filteredProjects.map(project => (
          <Card key={project.id}>
            <img 
              src={project.image} 
              alt={project.title} 
              style={{ width: '100%', height: '180px', objectFit: 'cover', borderTopLeftRadius: 'var(--radius)', borderTopRightRadius: 'var(--radius)' }} 
            />
            <CardBody>
              <div className="flex justify-between items-start mb-2">
                <span className="bg-primary text-white text-xs px-2 py-1 rounded font-bold">{project.category}</span>
              </div>
              <h4 className="font-bold text-lg mb-1">{project.title}</h4>
              <p className="text-sm text-muted font-semibold mb-2">{project.ngo}</p>
              
              <div className="flex flex-col gap-1 mb-4 text-sm text-muted">
                <span className="flex items-center gap-1"><MapPin size={16} /> {project.location}</span>
                <span><strong>Recurso:</strong> {project.resource}</span>
                <span><strong>Meta:</strong> {project.meta}</span>
              </div>
              
              <Button fullWidth onClick={() => navigate(`/projeto/${project.id}`)}>Ver Detalhes</Button>
            </CardBody>
          </Card>
        ))}
      </div>
    </div>
  );
}
