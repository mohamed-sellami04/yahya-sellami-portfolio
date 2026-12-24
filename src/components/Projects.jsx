import { useCallback, useEffect, useState } from 'react';
import { ArrowUpRight, CalendarDays, Play } from 'lucide-react';
import { additionalProjects, bluebox, projectDomains, secome } from '../data/portfolio';
import { assetUrl } from '../lib/utils';
import { Icon, Reveal, SectionHeading } from './ui';
import BlueboxCaseStudy from './BlueboxCaseStudy';
import SecomeCaseStudy from './SecomeCaseStudy';
import ProjectCaseStudy from './ProjectCaseStudy';
import ProjectModal from './ProjectModal';
import { useLanguage } from '../i18n';

// One list for every project card, sorted by start date (YYYY-MM), newest first.
// Projects without a start date go last.
const projects = [
  {
    id: 'bluebox',
    featured: true,
    start: '2026-02',
    title: bluebox.title,
    subtitle: bluebox.subtitle,
    organization: 'BlueBox Labs',
    period: 'Feb 2026 — Jun 2026',
    type: 'Full-stack & IoT internship',
    description: bluebox.summary,
    domains: bluebox.domains,
    logo: 'images/bluebox/bluebox-labs-logo.png',
    icon: 'Cpu',
    cover: { src: bluebox.featuredImage.src, alt: bluebox.featuredImage.alt },
    technologies: bluebox.technologies,
    Body: BlueboxCaseStudy,
  },
  {
    id: 'secome',
    start: '2025-06',
    title: secome.title,
    organization: secome.company,
    period: 'Jun 2025 — Aug 2025',
    type: 'Full-stack internship',
    description: secome.summary,
    domains: [secome.domain],
    logo: 'images/secome/secome-logo.png',
    icon: 'PanelsTopLeft',
    cover: { src: secome.screenshots[0].src, alt: secome.screenshots[0].alt, fit: 'contain' },
    technologies: secome.technologies,
    Body: SecomeCaseStudy,
  },
  ...additionalProjects.map(project => {
    const shot = project.images?.[0] || project.screenshots?.[0];
    return {
      ...project,
      domains: project.domains || [project.domain],
      cover: project.cover || (shot ? { src: shot.src, alt: shot.alt, fit: project.screenshots?.length ? 'contain' : 'cover' } : null),
      video: project.videos?.[0],
      Body: () => <ProjectCaseStudy project={project} />,
    };
  }),
].sort((a, b) => (b.start || '').localeCompare(a.start || ''));

// BlueBox keeps its brand name and translates only its subtitle.
const projectTitle = (project, t) => (project.subtitle ? `${project.title} ${t(project.subtitle)}` : t(project.title));

function Cover({ project }) {
  const { t } = useLanguage();
  if (project.video) return <div className="project-cover project-cover--video">
    {project.video.poster
      ? <img src={assetUrl(project.video.poster)} alt={t(project.video.label)} loading="lazy" />
      : <video src={`${assetUrl(project.video.src)}#t=0.1`} muted playsInline preload="metadata" aria-hidden="true" tabIndex={-1} />}
    <span className="cover-play" aria-hidden="true"><Play size={18} /></span>
  </div>;
  if (project.cover) return <div className={`project-cover project-cover--${project.cover.fit || 'cover'}`}>
    <img className={project.cover.srcLight ? 'theme-dark-only' : undefined} src={assetUrl(project.cover.src)} alt={t(project.cover.alt)} loading="lazy" />
    {project.cover.srcLight && <img className="theme-light-only" src={assetUrl(project.cover.srcLight)} alt={t(project.cover.alt)} loading="lazy" />}
  </div>;
  return <div className="project-cover project-cover--icon"><Icon name={project.icon} size={44} strokeWidth={1.4} /></div>;
}

export default function Projects() {
  const { t } = useLanguage();
  const [filter, setFilter] = useState('all');
  const [openId, setOpenId] = useState(null);
  // A case study can be linked directly, for example #project-bluebox.
  useEffect(() => {
    const openFromHash = () => {
      const id = window.location.hash.match(/^#project-(.+)$/)?.[1];
      if (id && projects.some(project => project.id === id)) setOpenId(id);
    };
    openFromHash();
    window.addEventListener('hashchange', openFromHash);
    return () => window.removeEventListener('hashchange', openFromHash);
  }, []);
  const showProject = id => { setOpenId(id); window.history.replaceState(null, '', `#project-${id}`); };
  const closeModal = useCallback(() => {
    setOpenId(null);
    if (window.location.hash.startsWith('#project-')) window.history.replaceState(null, '', `${window.location.pathname}${window.location.search}`);
  }, []);
  const domainName = id => t(projectDomains.find(domain => domain.id === id)?.short || id);
  const filters = [{ id: 'all', short: 'All' }, ...projectDomains];
  const countFor = id => (id === 'all' ? projects : projects.filter(project => project.domains.includes(id))).length;
  const visible = filter === 'all' ? projects : projects.filter(project => project.domains.includes(filter));
  const openProject = projects.find(project => project.id === openId);

  return <section id="projects" className="section section--alt" aria-labelledby="projects-title"><div className="container">
    <Reveal className="section-head-row">
      <SectionHeading number="02" eyebrow="SELECTED WORK" title={<span id="projects-title">{t('Code that leaves')} <span className="gradient-text">{t('the screen.')}</span></span>} description={t('Full-stack applications and connected systems built to solve real-world problems.')} />
      <div className="filter-tabs" role="group" aria-label={t('Filter projects by domain')}>
        {filters.map(item => <button key={item.id} type="button" className="filter-tab" aria-pressed={filter === item.id} onClick={() => setFilter(item.id)}>
          {item.icon && <Icon name={item.icon} size={15} />}
          <span>{t(item.short)}</span>
          <span className="filter-count">{countFor(item.id)}</span>
        </button>)}
      </div>
    </Reveal>

    <div className={`project-grid${filter === 'all' ? ' project-grid--all' : ''}`} aria-live="polite">
      {visible.map((project, index) => <article key={project.id} className={`project-card${project.featured && filter === 'all' ? ' project-card--featured' : ''}`}>
        <Cover project={project} />
        <div className="project-card-body">
          <div className="project-card-top">
            <span className="mono project-card-type">{project.featured ? `★ ${t('Featured')}` : t(project.type)}</span>
            {project.status === 'in-progress'
              ? <span className="status-badge">{t('In progress')}</span>
              : project.period && <span className="project-card-period"><CalendarDays size={13} aria-hidden="true" />{t(project.period)}</span>}
          </div>
          <h3>{projectTitle(project, t)}</h3>
          {project.organization && <p className="project-card-org">{project.organization}</p>}
          <p className="project-card-description">{t(project.description)}</p>
          <div className="domain-chips">{project.domains.map(id => <span key={id} className={`domain-chip domain-chip--${id}`}>{domainName(id)}</span>)}</div>
          <ul className="tech-list" aria-label={t('Technologies')}>
            {project.technologies.slice(0, 4).map(tech => <li key={tech}>{t(tech)}</li>)}
            {project.technologies.length > 4 && <li className="tech-more">+{project.technologies.length - 4}</li>}
          </ul>
          <button type="button" className="project-card-open" onClick={() => showProject(project.id)} aria-haspopup="dialog">
            {t('View case study')} <ArrowUpRight size={16} aria-hidden="true" />
            <span className="sr-only">: {projectTitle(project, t)}</span>
          </button>
        </div>
      </article>)}
    </div>

    {openProject && <ProjectModal project={{ ...openProject, title: projectTitle(openProject, t) }} domainName={domainName} onClose={closeModal} />}
  </div></section>;
}
