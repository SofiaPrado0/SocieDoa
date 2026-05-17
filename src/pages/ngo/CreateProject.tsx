import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../../components/Button';
import { Input } from '../../components/Input';
import { Card, CardHeader, CardBody } from '../../components/Card';

export function CreateProject() {
  const navigate = useNavigate();
  const [success, setSuccess] = useState(false);
  const [resourceType, setResourceType] = useState('monetario');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSuccess(true);
    setTimeout(() => {
      navigate('/ngo/dashboard');
    }, 3000);
  };

  return (
    <div className="container mt-4 mb-4 flex justify-center">
      <Card className="w-full" style={{ maxWidth: '800px' }}>
        <CardHeader>
          <h2 className="font-bold text-primary" style={{ fontSize: 'var(--font-size-xl)' }}>
            Cadastrar Nova Solicitação/Projeto
          </h2>
        </CardHeader>
        <CardBody>
          {success ? (
            <div className="text-center py-4">
              <h3 className="text-success font-bold mb-2">Projeto publicado com sucesso!</h3>
              <p>As empresas parceiras já podem visualizar sua solicitação.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="grid gap-2">
              <Input label="Nome do projeto" required placeholder="Ex: Construção da nova biblioteca" />
              
              <Input label="Descrição" as="textarea" rows={4} required placeholder="Descreva detalhadamente a necessidade do projeto, o impacto que ele causará e como os recursos serão utilizados." />
              
              <div className="grid grid-cols-2 gap-2" style={{ gridTemplateColumns: '1fr 1fr' }}>
                <Input 
                  label="Tipo de recurso necessário" 
                  as="select" 
                  required 
                  value={resourceType}
                  onChange={(e) => setResourceType(e.target.value)}
                  options={[
                    { value: 'monetario', label: 'Monetário' },
                    { value: 'material', label: 'Material (Itens físicos)' },
                    { value: 'voluntariado', label: 'Voluntariado' },
                  ]} 
                />
              </div>

              <Input 
                label="Foto de apresentação (URL ou Arquivo)" 
                type="file" 
                accept="image/*" 
                className="mb-2"
              />

              {resourceType === 'monetario' && (
                <Input label="Valor / Meta de arrecadação (R$)" type="number" required placeholder="Ex: 5000" />
              )}
              
              <div className="grid grid-cols-2 gap-2" style={{ gridTemplateColumns: '1fr 1fr' }}>
                <Input label="Categoria da causa" as="select" required options={[
                  { value: 'educacao', label: 'Educação' },
                  { value: 'saude', label: 'Saúde' },
                  { value: 'meio_ambiente', label: 'Meio Ambiente' },
                  { value: 'animais', label: 'Causa Animal' },
                  { value: 'assistencia', label: 'Assistência Social' },
                ]} />
                <Input label="Localização (Onde o projeto será executado)" required placeholder="Cidade, Estado" />
              </div>

              <div className="flex gap-2 justify-end mt-4">
                <Button type="button" variant="ghost" onClick={() => navigate('/ngo/dashboard')}>Cancelar</Button>
                <Button type="submit">Publicar Solicitação</Button>
              </div>
            </form>
          )}
        </CardBody>
      </Card>
    </div>
  );
}
