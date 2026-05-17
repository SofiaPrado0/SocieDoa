import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Heart } from 'lucide-react';
import { Button } from '../components/Button';
import { Input } from '../components/Input';
import { Card, CardHeader, CardBody, CardFooter } from '../components/Card';

export function RegisterNGO() {
  const navigate = useNavigate();
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSuccess(true);
    setTimeout(() => {
      navigate('/login');
    }, 4000);
  };

  return (
    <div className="container mt-4 flex justify-center items-center" style={{ minHeight: 'calc(100vh - 8rem)' }}>
      <Card className="w-full" style={{ maxWidth: '600px' }}>
        <CardHeader>
          <div className="flex justify-center mb-1 text-secondary">
            <Heart size={32} />
          </div>
          <h2 className="text-center font-bold text-primary" style={{ fontSize: 'var(--font-size-2xl)' }}>
            Cadastro de ONG
          </h2>
          <p className="text-center text-muted mt-1">Junte-se à nossa rede e conecte-se com empresas parceiras.</p>
        </CardHeader>
        <CardBody>
          {success ? (
            <div className="text-center py-4">
              <h3 className="text-success font-bold mb-2">Cadastro realizado com sucesso!</h3>
              <p>Sua ONG ficará <strong>pendente de validação</strong> antes de aparecer publicamente para empresas. Você será redirecionado para o login em breve.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="grid gap-2">
              <div className="grid grid-cols-2 gap-2" style={{ gridTemplateColumns: '1fr 1fr' }}>
                <Input label="Nome da ONG" required placeholder="Ex: Instituto Esperança" />
                <Input label="CNPJ" required placeholder="00.000.000/0000-00" />
              </div>
              
              <Input label="Área de atuação / Causa social" as="select" required options={[
                { value: '', label: 'Selecione uma causa' },
                { value: 'educacao', label: 'Educação' },
                { value: 'saude', label: 'Saúde' },
                { value: 'meio_ambiente', label: 'Meio Ambiente' },
                { value: 'animais', label: 'Causa Animal' },
                { value: 'assistencia', label: 'Assistência Social' },
              ]} />
              
              <Input label="Objetivo da organização" as="textarea" rows={3} required placeholder="Descreva brevemente a missão da sua ONG" />
              
              <div className="grid grid-cols-2 gap-2" style={{ gridTemplateColumns: '1fr 1fr' }}>
                <Input label="E-mail" type="email" required placeholder="contato@ong.org.br" />
                <Input label="Telefone" required placeholder="(11) 99999-9999" />
              </div>
              
              <Input label="Endereço / Localização" required placeholder="Cidade, Estado" />
              <Input label="Documentos para validação jurídica" type="file" />
              <Input label="Senha" type="password" required placeholder="Crie uma senha forte" />

              <Button type="submit" fullWidth className="mt-2">
                Concluir Cadastro
              </Button>
            </form>
          )}
        </CardBody>
        {!success && (
          <CardFooter>
            <p className="text-center text-muted" style={{ fontSize: 'var(--font-size-sm)' }}>
              Já tem conta? <Link to="/login" className="font-semibold text-primary">Faça login</Link>
            </p>
          </CardFooter>
        )}
      </Card>
    </div>
  );
}
