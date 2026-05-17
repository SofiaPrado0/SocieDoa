import React, { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Building2 } from 'lucide-react';
import { Button } from '../components/Button';
import { Input } from '../components/Input';
import { Card, CardHeader, CardBody, CardFooter } from '../components/Card';

export function RegisterCompany() {
  const navigate = useNavigate();
  const [success, setSuccess] = useState(false);
  const [logoFile, setLogoFile] = useState<File | null>(null);
  const [logoPreview, setLogoPreview] = useState<string | null>(null);

  useEffect(() => {
    return () => {
      if (logoPreview) {
        URL.revokeObjectURL(logoPreview);
      }
    };
  }, [logoPreview]);

  const handleLogoChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0] ?? null;
    setLogoFile(file);
    setLogoPreview(file ? URL.createObjectURL(file) : null);
  };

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
          <div className="flex justify-center mb-1 text-primary">
            <Building2 size={32} />
          </div>
          <h2 className="text-center font-bold text-primary" style={{ fontSize: 'var(--font-size-2xl)' }}>
            Cadastro de Empresa
          </h2>
          <p className="text-center text-muted mt-1">Encontre ONGs e projetos alinhados ao seu perfil social.</p>
        </CardHeader>
        <CardBody>
          {success ? (
            <div className="text-center py-4">
              <h3 className="text-success font-bold mb-2">Cadastro realizado com sucesso!</h3>
              <p>Sua conta foi criada. Você será redirecionado para o login em breve.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="grid gap-2">
              <div className="grid grid-cols-2 gap-2" style={{ gridTemplateColumns: '1fr 1fr' }}>
                <Input label="Nome da Empresa" required placeholder="Ex: Tech Solutions" />
                <Input label="CNPJ" required placeholder="00.000.000/0000-00" />
              </div>
              
              <Input label="Setor de atuação" required placeholder="Ex: Tecnologia, Varejo, Indústria..." />
              
              <Input label="Diretrizes de responsabilidade social corporativa" as="textarea" rows={3} placeholder="Quais as causas que a sua empresa apoia?" />
              
              <div className="grid grid-cols-2 gap-2" style={{ gridTemplateColumns: '1fr 1fr' }}>
                <Input label="E-mail" type="email" required placeholder="contato@empresa.com.br" />
                <Input label="Telefone" required placeholder="(11) 99999-9999" />
              </div>
              
              <Input label="Localização" required placeholder="Cidade, Estado" />
              <Input label="Senha" type="password" required placeholder="Crie uma senha forte" />

              <div className="grid gap-2">
                <label className="font-semibold text-sm">Logo da Empresa</label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleLogoChange}
                  className="border border-border rounded-lg bg-surface px-3 py-2 text-sm text-text-main"
                />
                {logoPreview && (
                  <div className="mt-2 rounded-xl border border-border overflow-hidden w-40 h-40 bg-surface flex items-center justify-center">
                    <img src={logoPreview} alt="Prévia da logo" className="max-w-full max-h-full" />
                  </div>
                )}
              </div>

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
