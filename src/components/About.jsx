import { Cpu, Layers, ShieldCheck } from 'lucide-react';
import { profile } from '../data/portfolio';
import { assetUrl } from '../lib/utils';
import { Reveal, SectionHeading } from './ui';
import { useLanguage } from '../i18n';

export default function About() {
  const { t } = useLanguage();
  const principles = [
    [Cpu, 'Embedded systems', 'Firmware, sensors, and controllers that run in the field.'],
    [Layers, 'Full-stack software', 'APIs, databases, web dashboards, and mobile apps.'],
    [ShieldCheck, 'Reliable delivery', 'API, integration, and system testing from end to end.'],
  ];
  return <section id="about" className="section" aria-labelledby="about-title">
    <div className="container about-grid">
      <Reveal className="about-identity">
        <div className="photo-frame">
          {profile.photo
            ? <img className="profile-photo" src={assetUrl(profile.photo)} alt={profile.name} width="600" height="600" />
            : <div className="profile-monogram" aria-label={`${profile.name} initials`}>MYS</div>}
        </div>
        <div className="identity-caption"><strong>{profile.name}</strong><span>{t(profile.title)}</span></div>
      </Reveal>
      <div className="about-copy">
        <Reveal><SectionHeading number="01" eyebrow="ABOUT ME" title={<span id="about-title">{t('I build full-stack and IoT systems that connect software with the physical world.')}</span>} /></Reveal>
        <Reveal delay={60}>
          <p className="about-text">{t('Computer Science and Information Systems graduate with hands-on experience in full-stack development, IoT systems, and software testing. Experienced in API, integration, and system testing across backend, web, mobile, and embedded environments. Skilled in Spring Boot, PostgreSQL, React, Flutter, C/C++, REST APIs, MQTT, and hardware–software integration. Strong understanding of end-to-end system behavior with a focus on reliability, software quality, and problem solving.')}</p>
        </Reveal>
        <Reveal delay={100} className="about-principles">
          {principles.map(([PrincipleIcon, title, text]) => <div key={title} className="principle">
            <PrincipleIcon size={20} aria-hidden="true" />
            <strong>{t(title)}</strong>
            <span>{t(text)}</span>
          </div>)}
        </Reveal>
        <Reveal delay={140} className="availability-note"><p><strong>{t('Available for daytime work.')}</strong> {t('My engineering classes are in the evening.')}</p></Reveal>
      </div>
    </div>
  </section>;
}
