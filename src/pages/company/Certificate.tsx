import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Award, Download, Eye, X } from 'lucide-react';
import { Button } from '../../components/Button';
import { Card, CardBody } from '../../components/Card';
import { useAuth } from '../../context/AuthContext';

export function Certificate() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [selectedCert, setSelectedCert] = useState<number | null>(null);

  const certificates = [
    {
      id: 1,
      ngoName: 'ONG Verde Vivo',
      projectName: 'Reflorestamento Local',
      date: '17/05/2026',
    },
    {
      id: 2,
      ngoName: 'Instituto Futuro',
      projectName: 'Inclusão Digital para Jovens',
      date: '10/04/2026',
    }
  ];

  const activeCert = certificates.find(c => c.id === selectedCert);
  const companyName = user?.name || 'Empresa Solidária';

  return (
    <div className="container mt-4 mb-4">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-primary font-bold" style={{ fontSize: 'var(--font-size-2xl)' }}>Meus Certificados</h1>
        <Button variant="outline" onClick={() => navigate(-1)}>Voltar</Button>
      </div>

      {!selectedCert ? (
        <div className="grid gap-4" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))' }}>
          {certificates.map(cert => (
            <Card key={cert.id} className="cursor-pointer hover-scale transition-all" style={{ borderTop: '4px solid var(--color-primary)' }}>
              <CardBody className="text-center py-6">
                <Award size={48} className="text-secondary mx-auto mb-4" />
                <h3 className="font-bold text-lg mb-1">{cert.projectName}</h3>
                <p className="text-sm text-muted mb-2">{cert.ngoName}</p>
                <p className="text-xs text-muted mb-4">Emitido em: {cert.date}</p>
                <Button fullWidth variant="outline" icon={<Eye size={16} />} onClick={() => setSelectedCert(cert.id)}>
                  Ver Certificado
                </Button>
              </CardBody>
            </Card>
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center animate-fade-in">
          <div className="w-full flex justify-end mb-4 max-w-4xl">
             <Button variant="ghost" onClick={() => setSelectedCert(null)} icon={<X size={18} />}>Fechar</Button>
          </div>
          <Card className="w-full max-w-4xl" style={{ border: '8px solid var(--color-primary)' }}>
            <CardBody className="text-center p-8 relative">
              <div className="absolute top-4 right-4 opacity-10">
                <Award size={120} />
              </div>
              
              <div className="flex justify-center mb-4">
                <Award size={64} className="text-secondary" />
              </div>
              
              <h2 className="text-primary font-bold uppercase tracking-widest mb-6" style={{ fontSize: 'var(--font-size-3xl)' }}>
                Certificado de Parceiro Social
              </h2>

              <p className="text-lg mb-2 text-muted">Certificamos com orgulho que a empresa</p>
              <h3 className="font-bold text-2xl mb-4 text-text-main border-b-2 border-primary inline-block pb-1 px-8">
                {companyName}
              </h3>

              <p className="text-lg mb-2 text-muted">apoiou ativamente a iniciativa social</p>
              <h4 className="font-bold text-xl mb-4 text-secondary">
                "{activeCert?.projectName}"
              </h4>

              <p className="text-lg mb-8 text-muted">
                promovida pela instituição <strong>{activeCert?.ngoName}</strong>, contribuindo para um impacto social positivo e transformador em nossa sociedade.
              </p>

              <div className="flex justify-between items-end mt-12 px-8">
                <div className="text-center">
                  <div className="border-t border-text-main w-48 mb-2"></div>
                  <p className="text-sm font-bold">SocieDoa</p>
                  <p className="text-xs text-muted">Plataforma</p>
                </div>
                
                <div className="text-right">
                  <p className="text-sm font-bold text-muted">Data de Emissão</p>
                  <p>{activeCert?.date}</p>
                </div>
              </div>
            </CardBody>
          </Card>

          <div className="mt-6 flex gap-4">
            <Button icon={<Download size={18} />}>Baixar Certificado (PDF)</Button>
          </div>
        </div>
      )}
    </div>
  );
}
