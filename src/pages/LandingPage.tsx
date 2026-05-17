
import { useNavigate } from 'react-router-dom';
import { Heart, Building2, Globe } from 'lucide-react';
import { Button } from '../components/Button';
import styles from './LandingPage.module.css';

const partners = [
  { id: 1, name: 'Tech Solutions', color: '#2563eb', initials: 'TS' },
  { id: 2, name: 'Logística Global', color: '#16a34a', initials: 'LG' },
  { id: 3, name: 'Construtora Base', color: '#d97706', initials: 'CB' },
  { id: 4, name: 'Saúde & Vida', color: '#dc2626', initials: 'SV' },
  { id: 5, name: 'Educa Mais', color: '#7c3aed', initials: 'EM' },
];

export function LandingPage() {
  const navigate = useNavigate();

  return (
    <div>
      <section className={styles.hero}>
        <div className="container">
          <h1 className={styles.title}>
            Conectando empresas a causas que transformam vidas
          </h1>
          <p className={styles.subtitle}>
            O SocieDoa é a ponte entre organizações sociais que precisam de apoio e empresas que buscam investir em responsabilidade social corporativa com transparência e segurança.
          </p>
          <div className={styles.actions}>
            <Button size="lg" onClick={() => navigate('/cadastro-empresa')}>
              Sou uma Empresa
            </Button>
            <Button size="lg" variant="secondary" onClick={() => navigate('/cadastro-ong')}>
              Sou uma ONG
            </Button>
            <Button size="lg" variant="outline" onClick={() => navigate('/causas')}>
              Ver Causas
            </Button>
          </div>
        </div>
      </section>

      <section className={styles.featuresSection}>
        <h2 className="text-center font-bold text-primary mb-4" style={{ fontSize: 'var(--font-size-3xl)' }}>
          Por que usar o SocieDoa?
        </h2>
        
        <div className={styles.featuresGrid}>
          <div className={styles.featureCard}>
            <div className={styles.iconWrapper}>
              <Heart size={32} />
            </div>
            <h3 className={styles.featureTitle}>Para ONGs</h3>
            <p className={styles.featureDesc}>
              Ganhe visibilidade e conecte-se com empresas interessadas em apoiar projetos de impacto social, aumentando suas chances de captar recursos.
            </p>
          </div>

          <div className={styles.featureCard}>
            <div className={styles.iconWrapper}>
              <Building2 size={32} />
            </div>
            <h3 className={styles.featureTitle}>Para Empresas</h3>
            <p className={styles.featureDesc}>
              Encontre projetos perfeitamente alinhados à sua política de responsabilidade social. Doe com confiança para ONGs validadas pela plataforma.
            </p>
          </div>

          <div className={styles.featureCard}>
            <div className={styles.iconWrapper}>
              <Globe size={32} />
            </div>
            <h3 className={styles.featureTitle}>Para a Sociedade</h3>
            <p className={styles.featureDesc}>
              Ao facilitar essa conexão, fortalecemos o terceiro setor, impulsionando melhorias em educação, saúde, meio ambiente e assistência social.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 bg-background mt-12 border-t border-border">
        <div className="container text-center">
          <h2 className="font-bold text-primary mb-4 tracking-wide uppercase" style={{ fontSize: 'var(--font-size-xl)' }}>
            Empresas Parceiras
          </h2>
          <p className="text-muted mb-10 max-w-2xl mx-auto">
            Empresas que já confiam no SocieDoa e podem incluir a logo da sua marca para ganhar visibilidade na plataforma.
          </p>

          <div className={styles.partnerList}>
            {partners.map((partner) => (
              <div key={partner.id} className={styles.partnerCard}>
                <div className={styles.partnerLogo} style={{ backgroundColor: partner.color }}>
                  <span>{partner.initials}</span>
                </div>
                <span className={styles.partnerName}>{partner.name}</span>
              </div>
            ))}
          </div>

          <Button variant="secondary" className="mt-8">
            Ver Todos
          </Button>
        </div>
      </section>
    </div>
  );
}
