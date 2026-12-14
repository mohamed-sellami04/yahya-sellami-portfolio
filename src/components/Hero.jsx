import { ArrowUpRight, MapPin } from 'lucide-react';
import { additionalProjects, experiences, profile, projectDomains } from '../data/portfolio';
import { Button, CvButton, SocialLinks } from './ui';
import { useLanguage } from '../i18n';

// BlueBox and SECOME have their own case studies; the rest live in additionalProjects.
const projectCount = 2 + additionalProjects.length;
const internshipCount = experiences.filter(item => item.label === 'Professional internship').length;

export default function Hero() {
  const { t } = useLanguage();
  const nameParts = profile.name.split(/\s+/);
  const familyName = nameParts.pop();
  const givenNames = nameParts.join(' ');
  const stats = [
    [internshipCount, 'Internships'],
    [projectCount, 'Projects'],
    [projectDomains.length, 'Domains: web, mobile, embedded, AI'],
  ];

  return <section id="home" className="hero" aria-labelledby="hero-heading">
    <div className="container hero-grid">
      <div className="hero-copy">
        <div className="availability"><span className="status-dot" aria-hidden="true" />{t(profile.availability)}</div>
        <p className="hero-kicker mono">{'>'} {t('full-stack · iot · software testing')}</p>
        <h1 id="hero-heading"><bdi>{givenNames}</bdi> <span><bdi>{familyName}.</bdi></span></h1>
        <p className="hero-role">{t('I build software that talks to hardware.')}</p>
        <p className="hero-summary">{t('Full-stack development, IoT systems, hardware-software integration, and software testing.')}</p>
        <div className="hero-buttons">
          <Button href="#projects">{t('View projects')} <ArrowUpRight size={17} aria-hidden="true" /></Button>
          <CvButton />
        </div>
        <div className="hero-meta">
          <span><MapPin size={15} aria-hidden="true" />{t(profile.location)}</span>
          <SocialLinks />
        </div>
      </div>

      <div className="hero-side">
        <div className="code-card" aria-hidden="true" dir="ltr">
          <div className="code-card-bar"><i /><i /><i /><span>~/yahya/profile.json</span></div>
          <pre><code>
            <span className="c-p">{'{'}</span>{'\n'}
            {'  '}<span className="c-k">"role"</span>: <span className="c-s">"Full-Stack &amp; IoT Developer"</span>,{'\n'}
            {'  '}<span className="c-k">"domains"</span>: [<span className="c-s">"web"</span>, <span className="c-s">"mobile"</span>, <span className="c-s">"embedded"</span>, <span className="c-s">"ai"</span>],{'\n'}
            {'  '}<span className="c-k">"stack"</span>: [<span className="c-s">"Spring Boot"</span>, <span className="c-s">"React"</span>,{'\n'}
            {'            '}<span className="c-s">"Flutter"</span>, <span className="c-s">"ESP32"</span>, <span className="c-s">"C/C++"</span>],{'\n'}
            {'  '}<span className="c-k">"testing"</span>: <span className="c-s">"API · integration · system"</span>,{'\n'}
            {'  '}<span className="c-k">"based_in"</span>: <span className="c-s">"{profile.location}"</span>,{'\n'}
            {'  '}<span className="c-k">"open_to_work"</span>: <span className="c-s">true</span>{'\n'}
            <span className="c-p">{'}'}</span>
          </code></pre>
        </div>
        <dl className="hero-stats">
          {stats.map(([value, label]) => <div key={label}><dt>{t(label)}</dt><dd>{String(value).padStart(2, '0')}</dd></div>)}
        </dl>
      </div>
    </div>
  </section>;
}
