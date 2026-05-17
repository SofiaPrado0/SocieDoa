import { MapPin, Mail, Phone, Heart, Globe, Leaf, Users, Shield } from 'lucide-react';
import { Button } from './Button';
import styles from './Footer.module.css';

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>

        <div className={styles.leftSide}>
          <div>
            <h2 className={styles.heading} style={{ color: '#ffffff' }}>SocieDoa</h2>
            <p className={styles.description}>
              Um espaço de conexão entre quem quer ajudar e quem precisa, com transparência e cuidado social.
            </p>
          </div>

          <div className={styles.contactInfo}>
            <p className={styles.contactRow}><MapPin size={18} /> Av. Paulista, 1000 - Bela Vista, São Paulo/SP</p>
            <p className={styles.contactRow}><Mail size={18} /> contato@sociedoa.org.br</p>
            <p className={styles.contactRow}><Phone size={18} /> (11) 99999-9999</p>
          </div>

          <div className={styles.buttonsRow}>
            <Button variant="outline" className={styles.footerButton}>COMO CHEGAR</Button>
            <Button variant="outline" className={styles.footerButton}>FALE CONOSCO</Button>
            <Button variant="outline" className={styles.footerButton}>POLÍTICA DE PRIVACIDADE</Button>
          </div>
        </div>

        <div className={styles.rightSide}>
          <p className={styles.subtitle}>
            O SocieDoa apoia os Objetivos de Desenvolvimento Sustentável
          </p>

          <div className={styles.badgesGrid}>
            <div className={styles.badgeCard}>
              <div className={styles.badgeIcon} style={{ backgroundColor: '#059669' }}>
                <Heart size={20} />
              </div>
              <span className={styles.badgeLabel}>Saúde</span>
            </div>

            <div className={styles.badgeCard}>
              <div className={styles.badgeIcon} style={{ backgroundColor: '#3b82f6' }}>
                <Leaf size={20} />
              </div>
              <span className={styles.badgeLabel}>Meio Ambiente</span>
            </div>

            <div className={styles.badgeCard}>
              <div className={styles.badgeIcon} style={{ backgroundColor: '#f59e0b' }}>
                <Users size={20} />
              </div>
              <span className={styles.badgeLabel}>Igualdade</span>
            </div>

            <div className={styles.badgeCard}>
              <div className={styles.badgeIcon} style={{ backgroundColor: '#3b82f6' }}>
                <Globe size={20} />
              </div>
              <span className={styles.badgeLabel}>Parcerias</span>
            </div>

            <div className={styles.badgeCard}>
              <div className={styles.badgeIcon} style={{ backgroundColor: '#8b5cf6' }}>
                <Shield size={20} />
              </div>
              <span className={styles.badgeLabel}>Paz e Justiça</span>
            </div>
          </div>
        </div>
      </div>

      <div className={styles.bottomBar}>
        &copy; {new Date().getFullYear()} SocieDoa. Todos os direitos reservados.
      </div>
    </footer>
  );
}
