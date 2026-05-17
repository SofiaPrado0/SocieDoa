import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Mail, Phone, HeartHandshake, CheckCircle2 } from 'lucide-react';
import { Button } from '../../components/Button';
import { Card, CardHeader, CardBody } from '../../components/Card';

export function InterestConfirm() {
  const navigate = useNavigate();
  const [confirmed, setConfirmed] = useState(false);


  const ngoContact = {
    email: 'contato@ongverdevivo.org.br',
    phone: '(92) 98888-7777',
    contactPerson: 'Marina Silva'
  };

  const handleConfirm = () => {
    setConfirmed(true);

  };

  return (
    <div className="container mt-4 mb-4 flex justify-center">
      <Card className="w-full" style={{ maxWidth: '600px' }}>
        <CardHeader>
          <div className="flex justify-center mb-2">
            <HeartHandshake size={48} className="text-secondary" />
          </div>
          <h2 className="text-center font-bold text-primary" style={{ fontSize: 'var(--font-size-2xl)' }}>
            Manifestar Interesse
          </h2>
        </CardHeader>
        <CardBody>
          {!confirmed ? (
            <div className="text-center">
              <p className="mb-4 text-lg">
                Você está prestes a manifestar interesse em apoiar o projeto <strong>Reflorestamento Local</strong>.
              </p>
              <p className="text-muted mb-4">
                Ao confirmar, uma notificação será enviada para a ONG e os dados de contato direto serão liberados para que vocês possam conversar sobre a parceria.
              </p>
              <div className="flex gap-2 justify-center mt-4">
                <Button variant="outline" onClick={() => navigate(-1)}>Cancelar</Button>
                <Button onClick={handleConfirm}>Confirmar Interesse</Button>
              </div>
            </div>
          ) : (
            <div className="text-center animate-fade-in">
              <div className="flex justify-center mb-2 text-success">
                <CheckCircle2 size={48} />
              </div>
              <h3 className="font-bold text-success mb-2" style={{ fontSize: 'var(--font-size-xl)' }}>
                Interesse Registrado!
              </h3>
              <p className="mb-4">
                A ONG foi notificada e já sabe do seu interesse. Abaixo estão os dados para contato direto:
              </p>
              
              <div className="bg-background p-4 rounded-lg border border-border text-left inline-block w-full mb-4">
                <p className="flex items-center gap-2 mb-2"><Mail size={18} className="text-primary" /> {ngoContact.email}</p>
                <p className="flex items-center gap-2 mb-2"><Phone size={18} className="text-primary" /> {ngoContact.phone}</p>
                <p className="text-sm text-muted mt-2 border-t border-border pt-2">Falar com: {ngoContact.contactPerson}</p>
              </div>

              <Button fullWidth onClick={() => navigate('/company/dashboard')}>Voltar ao Dashboard</Button>
            </div>
          )}
        </CardBody>
      </Card>
    </div>
  );
}
