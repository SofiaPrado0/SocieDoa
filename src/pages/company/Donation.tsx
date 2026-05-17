import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Heart, CheckCircle2, ChevronRight, ChevronLeft, QrCode } from 'lucide-react';
import { Button } from '../../components/Button';
import { Input } from '../../components/Input';
import { Card, CardHeader, CardBody } from '../../components/Card';

export function Donation() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    frequency: 'unica',
    amount: '',
    customAmount: '',
    companyName: '',
    cnpj: '',
    paymentMethod: 'pix',
    cardNumber: '',
    cardName: '',
    cardExpiry: '',
    cardCvv: ''
  });

  const updateForm = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleNext = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (step < 4) setStep(step + 1);
  };

  const handleBack = () => {
    if (step > 1) setStep(step - 1);
    else navigate(-1);
  };

  const renderStep1 = () => (
    <form onSubmit={handleNext} className="animate-fade-in">
      <h3 className="font-bold text-lg mb-4 text-primary">Etapa 1: Valor e Frequência</h3>
      
      <div className="mb-4">
        <label className="block text-sm font-bold mb-2">Frequência da Doação</label>
        <div className="flex gap-2">
          <Button type="button" fullWidth variant={formData.frequency === 'unica' ? 'primary' : 'outline'} onClick={() => updateForm('frequency', 'unica')}>Doação Única</Button>
          <Button type="button" fullWidth variant={formData.frequency === 'mensal' ? 'primary' : 'outline'} onClick={() => updateForm('frequency', 'mensal')}>Mensal</Button>
        </div>
      </div>

      <div className="mb-4">
        <label className="block text-sm font-bold mb-2">Valor</label>
        <div className="grid grid-cols-3 gap-2 mb-2">
          {['100', '500', '1000'].map(val => (
            <Button 
              key={val} 
              type="button" 
              variant={formData.amount === val ? 'primary' : 'outline'}
              onClick={() => { updateForm('amount', val); updateForm('customAmount', ''); }}
            >
              R$ {val}
            </Button>
          ))}
        </div>
        <Input 
          type="number" 
          placeholder="Ou digite outro valor (R$)"
          value={formData.customAmount}
          onChange={(e) => { updateForm('customAmount', e.target.value); updateForm('amount', 'custom'); }}
        />
      </div>

      <div className="flex justify-end gap-2 mt-6">
        <Button type="button" variant="ghost" onClick={handleBack}>Cancelar</Button>
        <Button type="submit" disabled={!formData.amount && !formData.customAmount}>Continuar</Button>
      </div>
    </form>
  );

  const renderStep2 = () => (
    <form onSubmit={handleNext} className="animate-fade-in">
      <h3 className="font-bold text-lg mb-4 text-primary">Etapa 2: Identificação</h3>
      
      <Input label="Nome da Empresa" required value={formData.companyName} onChange={e => updateForm('companyName', e.target.value)} />
      <div className="mt-4">
        <Input label="CNPJ" required placeholder="00.000.000/0000-00" value={formData.cnpj} onChange={e => updateForm('cnpj', e.target.value)} />
      </div>
      
      <div className="flex justify-between mt-6">
        <Button type="button" variant="outline" onClick={handleBack} icon={<ChevronLeft size={16}/>}>Voltar</Button>
        <Button type="submit">Continuar</Button>
      </div>
    </form>
  );

  const renderStep3 = () => (
    <form onSubmit={handleNext} className="animate-fade-in">
      <h3 className="font-bold text-lg mb-4 text-primary">Etapa 3: Pagamento</h3>
      
      <div className="mb-4">
        <label className="block text-sm font-bold mb-2">Método de Pagamento</label>
        <div className="flex gap-2">
          <Button type="button" fullWidth variant={formData.paymentMethod === 'pix' ? 'primary' : 'outline'} onClick={() => updateForm('paymentMethod', 'pix')}>PIX</Button>
          <Button type="button" fullWidth variant={formData.paymentMethod === 'cartao' ? 'primary' : 'outline'} onClick={() => updateForm('paymentMethod', 'cartao')}>Cartão de Crédito</Button>
          <Button type="button" fullWidth variant={formData.paymentMethod === 'debito' ? 'primary' : 'outline'} onClick={() => updateForm('paymentMethod', 'debito')}>Cartão de Débito</Button>
        </div>
      </div>

      {formData.paymentMethod === 'pix' ? (
        <div className="bg-background p-4 rounded text-center border border-border">
          <QrCode size={120} className="mx-auto text-primary mb-4" />
          <p className="font-bold mb-1">Escaneie o QR Code ou use a chave abaixo:</p>
          <code className="bg-muted text-text-main px-2 py-1 rounded block mb-2 break-all text-sm font-mono">
            00020126580014br.gov.bcb.pix0136d80c...
          </code>
          <p className="text-sm text-muted">A aprovação leva apenas alguns segundos.</p>
        </div>
      ) : (
        <div className="grid gap-2">
          <Input label="Número do Cartão" placeholder="0000 0000 0000 0000" required value={formData.cardNumber} onChange={e => updateForm('cardNumber', e.target.value)} />
          <Input label="Nome no Cartão" required value={formData.cardName} onChange={e => updateForm('cardName', e.target.value)} />
          <div className="grid grid-cols-2 gap-2">
            <Input label="Validade (MM/AA)" placeholder="12/29" required value={formData.cardExpiry} onChange={e => updateForm('cardExpiry', e.target.value)} />
            <Input label="CVV" placeholder="123" required value={formData.cardCvv} onChange={e => updateForm('cardCvv', e.target.value)} type="password" />
          </div>
        </div>
      )}

      <div className="flex justify-between mt-6">
        <Button type="button" variant="outline" onClick={handleBack} icon={<ChevronLeft size={16}/>}>Voltar</Button>
        <Button type="submit">Finalizar Doação</Button>
      </div>
    </form>
  );

  const renderStep4 = () => (
     <div className="text-center animate-fade-in py-4">
      <div className="flex justify-center mb-4 text-success">
        <CheckCircle2 size={64} />
      </div>
      <h3 className="font-bold text-success mb-2" style={{ fontSize: 'var(--font-size-2xl)' }}>
        Doação Registrada com Sucesso!
      </h3>
      <p className="mb-6 text-muted text-lg">
        Agradecemos imensamente o seu apoio ao projeto <strong>Reflorestamento Local</strong>.
        O recibo e os detalhes foram enviados para o e-mail da empresa.
      </p>
      
      <div className="flex justify-center gap-4">
        <Button variant="outline" onClick={() => navigate('/company/dashboard')}>Voltar ao Dashboard</Button>
        <Button onClick={() => navigate('/company/certificados')}>Ver Meus Certificados</Button>
      </div>
    </div>
  );

  return (
    <div className="container mt-4 mb-4 flex justify-center">
      <Card className="w-full" style={{ maxWidth: '600px' }}>
        <CardHeader className="bg-primary text-white p-6" style={{ borderTopLeftRadius: 'var(--radius)', borderTopRightRadius: 'var(--radius)' }}>
          <div className="flex justify-center mb-2">
            <Heart size={40} className="text-white" />
          </div>
          <h2 className="text-center font-bold text-white" style={{ fontSize: 'var(--font-size-2xl)' }}>
            Apoio Financeiro
          </h2>
          {step < 4 && (
            <div className="flex justify-center gap-2 mt-4">
              {[1, 2, 3].map(s => (
                <div key={s} className={`h-2 w-16 rounded-full ${step >= s ? 'bg-white' : 'bg-white/30'}`} />
              ))}
            </div>
          )}
        </CardHeader>
        <CardBody className="p-8">
          {step === 1 && renderStep1()}
          {step === 2 && renderStep2()}
          {step === 3 && renderStep3()}
          {step === 4 && renderStep4()}
        </CardBody>
      </Card>
    </div>
  );
}
