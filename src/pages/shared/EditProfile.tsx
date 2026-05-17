import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../../components/Button';
import { Input } from '../../components/Input';
import { Card, CardHeader, CardBody } from '../../components/Card';
import { useAuth } from '../../context/AuthContext';

export function EditProfile() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSuccess(true);
    setTimeout(() => {
      setSuccess(false);
      navigate(user?.role === 'NGO' ? '/ngo/dashboard' : '/company/dashboard');
    }, 2000);
  };

  return (
    <div className="container mt-4 mb-4 flex justify-center">
      <Card className="w-full" style={{ maxWidth: '600px' }}>
        <CardHeader>
          <h2 className="font-bold text-primary" style={{ fontSize: 'var(--font-size-xl)' }}>
            Editar Perfil
          </h2>
        </CardHeader>
        <CardBody>
          {success ? (
            <div className="text-center py-4 text-success font-bold">
              Perfil atualizado com sucesso!
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="grid gap-2">
              <Input label="Nome" defaultValue={user?.name || ''} required />
              
              <div className="grid grid-cols-2 gap-2" style={{ gridTemplateColumns: '1fr 1fr' }}>
                <Input label="E-mail" type="email" defaultValue={user?.email || ''} required />
                <Input label="Telefone" defaultValue="(11) 99999-9999" required />
              </div>
              
              <Input label="Localização" defaultValue="São Paulo, SP" required />
              
              <Input label="Descrição institucional" as="textarea" rows={3} defaultValue="Trabalhando para um futuro melhor." />
              
              <Input label="Nova Senha (opcional)" type="password" placeholder="Deixe em branco para não alterar" />

              <div className="flex gap-2 justify-end mt-4">
                <Button type="button" variant="ghost" onClick={() => navigate(-1)}>Cancelar</Button>
                <Button type="submit">Salvar Alterações</Button>
              </div>
            </form>
          )}
        </CardBody>
      </Card>
    </div>
  );
}
