import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Package, CheckCircle2, ChevronRight, ChevronLeft, Truck, MapPin } from 'lucide-react';
import { Button } from '../../components/Button';
import { Input } from '../../components/Input';
import { Card, CardHeader, CardBody } from '../../components/Card';
import { MOCK_PROJECTS } from '../../data/mockProjects';

export function MaterialDonation() {
  const navigate = useNavigate();
  const { id } = useParams();
  const project = MOCK_PROJECTS.find(p => p.id === Number(id)) || MOCK_PROJECTS[0];

  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    itemDescription: '',
    quantity: '',
    condition: 'novo',
    logistics: 'entrega',
    cep: '',
    rua: '',
    numero: '',
    complemento: '',
    bairro: '',
    cidade: '',
    estado: '',
  });

  const updateForm = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleNext = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (step < 3) setStep(step + 1);
  };

  const handleBack = () => {
    if (step > 1) setStep(step - 1);
    else navigate(-1);
  };

  const renderStep1 = () => (
    <form onSubmit={handleNext} className="animate-fade-in">
      <h3 className="font-bold text-lg mb-4 text-primary">Etapa 1: Detalhes dos Itens</h3>
      
      <div className="mb-4">
        <label className="block text-sm font-bold mb-2">O que você está doando?</label>
        <textarea 
          className="w-full bg-background border border-border rounded px-3 py-2 text-text-main focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
          rows={3}
          placeholder="Ex: 50 cobertores, 10 pacotes de fraldas, 2 computadores..."
          required
          value={formData.itemDescription}
          onChange={(e) => updateForm('itemDescription', e.target.value)}
        />
      </div>

      <div className="grid grid-cols-2 gap-4 mb-4">
        <Input 
          label="Quantidade Total (aprox.)" 
          type="number" 
          placeholder="Ex: 50" 
          required 
          value={formData.quantity}
          onChange={(e) => updateForm('quantity', e.target.value)}
        />
        <Input 
          label="Condição dos Itens" 
          as="select" 
          required 
          value={formData.condition}
          onChange={(e) => updateForm('condition', e.target.value)}
          options={[
            { value: 'novo', label: 'Novos' },
            { value: 'usado_bom', label: 'Usados (Bom Estado)' },
            { value: 'misto', label: 'Misto (Novos e Usados)' },
          ]}
        />
      </div>

      <div className="flex justify-end gap-2 mt-6">
        <Button type="button" variant="ghost" onClick={handleBack}>Cancelar</Button>
        <Button type="submit" disabled={!formData.itemDescription || !formData.quantity}>Continuar</Button>
      </div>
    </form>
  );

  const renderStep2 = () => (
    <form onSubmit={handleNext} className="animate-fade-in">
      <h3 className="font-bold text-lg mb-4 text-primary">Etapa 2: Logística</h3>
      
      <div className="mb-4">
        <label className="block text-sm font-bold mb-2">Como os itens chegarão até a ONG?</label>
        <div className="flex flex-col gap-2">
          <Button 
            type="button" 
            className="justify-start text-left h-auto py-3 px-4" 
            variant={formData.logistics === 'entrega' ? 'primary' : 'outline'} 
            onClick={() => updateForm('logistics', 'entrega')}
            icon={<MapPin size={20} />}
          >
            <div>
              <p className="font-bold">Nós entregaremos</p>
              <p className={formData.logistics === 'entrega' ? 'text-white/80 text-xs font-normal' : 'text-muted text-xs font-normal'}>
                Levaremos os itens até o endereço da ONG.
              </p>
            </div>
          </Button>
          
          <Button 
            type="button" 
            className="justify-start text-left h-auto py-3 px-4" 
            variant={formData.logistics === 'coleta' ? 'primary' : 'outline'} 
            onClick={() => updateForm('logistics', 'coleta')}
            icon={<Truck size={20} />}
          >
            <div>
              <p className="font-bold">Solicitar Coleta</p>
              <p className={formData.logistics === 'coleta' ? 'text-white/80 text-xs font-normal' : 'text-muted text-xs font-normal'}>
                A ONG precisará buscar os itens na nossa empresa.
              </p>
            </div>
          </Button>
        </div>
      </div>

      {formData.logistics === 'coleta' && (
        <div className="mt-4 animate-fade-in bg-background p-4 rounded border border-border">
          <h4 className="font-bold mb-3 text-sm">Endereço de Coleta</h4>
          <div className="grid gap-3">
            <div className="grid grid-cols-2 gap-3">
              <Input label="CEP" required placeholder="00000-000" value={formData.cep} onChange={e => updateForm('cep', e.target.value)} />
              <Input label="Estado" required placeholder="Ex: SP" value={formData.estado} onChange={e => updateForm('estado', e.target.value)} />
            </div>
            <div className="grid grid-cols-3 gap-3">
              <div className="col-span-2">
                <Input label="Rua / Avenida" required value={formData.rua} onChange={e => updateForm('rua', e.target.value)} />
              </div>
              <Input label="Número" required value={formData.numero} onChange={e => updateForm('numero', e.target.value)} />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <Input label="Complemento" placeholder="Sala, Andar (Opcional)" value={formData.complemento} onChange={e => updateForm('complemento', e.target.value)} />
              <Input label="Bairro" required value={formData.bairro} onChange={e => updateForm('bairro', e.target.value)} />
            </div>
            <Input label="Cidade" required value={formData.cidade} onChange={e => updateForm('cidade', e.target.value)} />
          </div>
          <p className="text-xs text-muted mt-3">
            Nota: A coleta dependerá da disponibilidade logística da ONG.
          </p>
        </div>
      )}

      {formData.logistics === 'entrega' && (
        <div className="mt-4 animate-fade-in bg-background p-4 rounded border border-border text-sm text-muted">
          Os dados completos do endereço da ONG serão liberados na próxima tela após a confirmação da doação.
        </div>
      )}
      
      <div className="flex justify-between mt-6">
        <Button type="button" variant="outline" onClick={handleBack} icon={<ChevronLeft size={16}/>}>Voltar</Button>
        <Button type="submit" disabled={formData.logistics === 'coleta' && (!formData.cep || !formData.rua || !formData.numero || !formData.bairro || !formData.cidade || !formData.estado)}>Finalizar Doação</Button>
      </div>
    </form>
  );

  const renderStep3 = () => (
     <div className="text-center animate-fade-in py-4">
      <div className="flex justify-center mb-4 text-success">
        <CheckCircle2 size={64} />
      </div>
      <h3 className="font-bold text-success mb-2" style={{ fontSize: 'var(--font-size-2xl)' }}>
        Doação Registrada com Sucesso!
      </h3>
      <p className="mb-4 text-muted text-lg">
        Agradecemos imensamente o seu apoio ao projeto <strong>{project.title}</strong>.
      </p>
      
      <div className="bg-background p-4 rounded-lg border border-border text-left inline-block w-full mb-6">
        <h4 className="font-bold text-primary mb-2">Próximos Passos</h4>
        {formData.logistics === 'entrega' ? (
          <p className="text-sm text-muted mb-2">
            Você informou que fará a entrega. Por favor, entre em contato com a ONG para agendar o recebimento:
          </p>
        ) : (
          <p className="text-sm text-muted mb-2">
            A ONG foi notificada de que precisa buscar os itens no seu endereço. Eles entrarão em contato em breve usando as informações abaixo:
          </p>
        )}
        <div className="text-sm font-semibold mt-4">
          <p>E-mail: contato@ongverdevivo.org.br</p>
          <p>Telefone / WhatsApp: (92) 98888-7777</p>
        </div>
      </div>

      <div className="flex justify-center gap-4">
        <Button onClick={() => navigate('/company/dashboard')}>Voltar ao Dashboard</Button>
      </div>
    </div>
  );

  return (
    <div className="container mt-4 mb-4 flex justify-center">
      <Card className="w-full" style={{ maxWidth: '600px' }}>
        <CardHeader className="bg-primary text-white p-6" style={{ borderTopLeftRadius: 'var(--radius)', borderTopRightRadius: 'var(--radius)' }}>
          <div className="flex justify-center mb-2">
            <Package size={40} className="text-white" />
          </div>
          <h2 className="text-center font-bold text-white" style={{ fontSize: 'var(--font-size-2xl)' }}>
            Doação de Materiais
          </h2>
          <p className="text-center text-white/80 mt-1">{project.title}</p>
          
          {step < 3 && (
            <div className="flex justify-center gap-2 mt-4">
              {[1, 2].map(s => (
                <div key={s} className={`h-2 w-16 rounded-full ${step >= s ? 'bg-white' : 'bg-white/30'}`} />
              ))}
            </div>
          )}
        </CardHeader>
        <CardBody className="p-8">
          {step === 1 && renderStep1()}
          {step === 2 && renderStep2()}
          {step === 3 && renderStep3()}
        </CardBody>
      </Card>
    </div>
  );
}
