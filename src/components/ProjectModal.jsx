import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { ArrowUpRight, CalendarDays, X } from 'lucide-react';
import { assetUrl, safeExternalUrl } from '../lib/utils';
import { Icon } from './ui';
import { useLanguage } from '../i18n';

const focusable = 'a[href], button:not([disabled]), input, select, textarea, video[controls], [tabindex]:not([tabindex="-1"])';

// Full-screen case study for one project. Closes with Escape, the close button, or a click outside the panel.
export default function ProjectModal({ project, domainName, onClose }) {
  const { t } = useLanguage();
  const dialogRef = useRef(null);
  const closeRef = useRef(null);
  const href = safeExternalUrl(project.url);
  const Body = project.Body;

  useEffect(() => {
    const trigger = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();

    function onKeyDown(event) {
      // The image viewer inside a case study handles its own keys while it is open.
      if (document.querySelector('.album-viewer')) return;
      if (event.key === 'Escape') { event.preventDefault(); onClose(); return; }
      if (event.key !== 'Tab') return;
      const items = [...dialogRef.current.querySelectorAll(focusable)].filter(el => el.offsetParent !== null);
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    }

    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = previousOverflow;
      trigger?.focus?.();
    };
  }, [onClose]);

  return createPortal(
    <div className="project-modal" onClick={onClose}>
      <section ref={dialogRef} className="project-modal-panel" role="dialog" aria-modal="true" aria-labelledby="project-modal-title" onClick={event => event.stopPropagation()}>
        <header className="project-modal-header">
          <div className="project-modal-identity">
            <span className={`project-mark${project.logoWide ? ' project-mark--wide' : ''}`}>
              {project.logo ? <img src={assetUrl(project.logo)} alt="" /> : <Icon name={project.icon} size={22} />}
            </span>
            <div>
              <p className="mono project-modal-type">{t(project.type)}{project.status === 'in-progress' && <span className="status-badge">{t('In progress')}</span>}</p>
              <h2 id="project-modal-title">{project.title}</h2>
              <p className="project-modal-meta">
                {project.organization && <strong>{project.organization}</strong>}
                {project.period && <span><CalendarDays size={14} aria-hidden="true" />{t(project.period)}</span>}
              </p>
            </div>
          </div>
          <button type="button" ref={closeRef} className="icon-button" onClick={onClose} aria-label={t('Close case study')}><X size={20} /></button>
        </header>
        <div className="project-modal-body">
          <div className="project-modal-intro">
            <p>{t(project.description)}</p>
            <div className="project-modal-aside">
              <div className="domain-chips">{project.domains.map(id => <span key={id} className={`domain-chip domain-chip--${id}`}>{domainName(id)}</span>)}</div>
              {href && <a href={href} target="_blank" rel="noopener noreferrer" className="button button--secondary button--compact">{t(project.linkLabel || 'Explore project')} <ArrowUpRight size={15} aria-hidden="true" /></a>}
            </div>
          </div>
          <Body />
        </div>
      </section>
    </div>,
    document.body,
  );
}
