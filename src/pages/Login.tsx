import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Building2, Heart } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { Button } from '../components/Button';
import { Input } from '../components/Input';
import { Card, CardHeader, CardBody, CardFooter } from '../components/Card';
import { v4 as uuidv4 } from 'uuid';

export function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [role, setRole] = useState<'NGO' | 'COMPANY'>('COMPANY');
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!identifier || !password) {
      setError('Por favor, preencha todos os campos.');
      return;
    }


    const mockUser = {
      id: uuidv4(),
      name: role === 'NGO' ? 'ONG Esperança' : 'Empresa Solidária',
      role: role,
      email: identifier.includes('@') ? identifier : `${identifier}@example.com`,
    };

    login(mockUser);
    
    if (role === 'NGO') {
      navigate('/ngo/dashboard');
    } else {
      navigate('/company/dashboard');
    }
  };

  return (
    <div className="container mt-4 flex justify-center items-center" style={{ minHeight: 'calc(100vh - 8rem)' }}>
      <Card className="w-full" style={{ maxWidth: '400px' }}>
        <CardHeader>
          <h2 className="text-center font-bold text-primary" style={{ fontSize: 'var(--font-size-2xl)' }}>
            Entrar no SocieDoa
          </h2>
          <p className="text-center text-muted mt-1">Bem-vindo de volta!</p>
        </CardHeader>
        <CardBody>
          <div className="flex gap-2 mb-4 justify-center">
            <Button 
              variant={role === 'COMPANY' ? 'primary' : 'outline'} 
              size="sm" 
              onClick={() => setRole('COMPANY')}
              icon={<Building2 size={16} />}
            >
              Empresa
            </Button>
            <Button 
              variant={role === 'NGO' ? 'primary' : 'outline'} 
              size="sm" 
              onClick={() => setRole('NGO')}
              icon={<Heart size={16} />}
            >
              ONG
            </Button>
          </div>

          <form onSubmit={handleLogin}>
            <Input 
              label={role === 'COMPANY' ? "E-mail ou CNPJ" : "E-mail Institucional ou CNPJ"}
              type="text" 
              placeholder="Digite seu e-mail ou CNPJ" 
              value={identifier}
              onChange={(e) => setIdentifier(e.target.value)}
            />
            
            <Input 
              label="Senha" 
              type="password" 
              placeholder="Sua senha secreta" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            {error && <p className="text-danger font-semibold mt-1 mb-2" style={{ fontSize: 'var(--font-size-sm)' }}>{error}</p>}

            <Button type="submit" fullWidth className="mt-2">
              Entrar
            </Button>
          </form>
        </CardBody>
        <CardFooter>
          <p className="text-center text-muted" style={{ fontSize: 'var(--font-size-sm)' }}>
            Ainda não tem conta?{' '}
            <Link to={role === 'COMPANY' ? "/cadastro-empresa" : "/cadastro-ong"} className="font-semibold text-primary">
              Cadastre-se como {role === 'COMPANY' ? 'Empresa' : 'ONG'}
            </Link>
          </p>
        </CardFooter>
      </Card>
    </div>
  );
}
