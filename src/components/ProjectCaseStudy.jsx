import { Check } from 'lucide-react';
import { assetUrl } from '../lib/utils';
import { Tag } from './ui';
import ProjectGallery from './ProjectGallery';
import { useLanguage } from '../i18n';

// Case study for a project in additionalProjects. Every section is optional and
// appears only when its field is set in src/data/portfolio.js.
export default function ProjectCaseStudy({ project }) {
  const { t } = useLanguage();
  const list = items => <ul className="additional-project-highlights">{items.map(item => <li key={item}>{t(item)}</li>)}</ul>;

  return <div className="case-study additional-project-content">
    {project.steps?.length > 0 && <section className="case-section">
      <h4>{t('How it works')}</h4>
      <ol className="step-list">{project.steps.map((step, index) => <li key={step}><span className="mono">{String(index + 1).padStart(2, '0')}</span><p>{t(step)}</p></li>)}</ol>
    </section>}

    {project.features?.length > 0 && <section className="case-section project-features">
      <h4>{t('Main features')}</h4>
      <ul>{project.features.map(feature => <li key={feature}><Check size={16} aria-hidden="true" /><span>{t(feature)}</span></li>)}</ul>
    </section>}

    {(project.highlights?.length > 0 || (!project.stack && project.technologies?.length > 0)) && <div className="project-detail-grid">
      {project.highlights?.length > 0 && <section className="project-detail-block"><h4>{t('What I built')}</h4>{list(project.highlights)}</section>}
      {!project.stack && project.technologies?.length > 0 && <section className="project-detail-block"><h4>{t('Technologies')}</h4><div className="tags">{project.technologies.map(tech => <Tag key={tech}>{t(tech)}</Tag>)}</div></section>}
    </div>}

    {project.stack?.length > 0 && <section className="case-section">
      <h4>{t('Tech stack')}</h4>
      <div className="stack-grid">{project.stack.map(group => <div key={group.label} className="stack-group">
        <span className="mono">{t(group.label)}</span>
        <div className="tags">{group.items.map(item => <Tag key={item}>{t(item)}</Tag>)}</div>
      </div>)}</div>
    </section>}

    {project.challenges?.length > 0 && <section className="case-section">
      <h4>{t('Technical challenges')}</h4>
      <div className="challenge-grid">{project.challenges.map(challenge => <article key={challenge.title} className="challenge">
        <h5>{t(challenge.title)}</h5>
        <p>{t(challenge.text)}</p>
      </article>)}</div>
    </section>}

    {(project.testing?.length > 0 || project.learned?.length > 0) && <div className="project-detail-grid project-detail-grid--even">
      {project.testing?.length > 0 && <section className="project-detail-block"><h4>{t('Testing')}</h4>{list(project.testing)}</section>}
      {project.learned?.length > 0 && <section className="project-detail-block"><h4>{t('What I learned')}</h4>{list(project.learned)}</section>}
    </div>}

    {project.nextSteps?.length > 0 && <section className="case-section"><h4>{t('Next steps')}</h4>{list(project.nextSteps)}</section>}

    {project.videos?.length > 0 && <div className="additional-project-gallery additional-project-videos">
      {project.videos.map(video => <figure key={video.src}><video src={assetUrl(video.src)} poster={video.poster ? assetUrl(video.poster) : undefined} controls muted playsInline preload="metadata" width={video.width} height={video.height} aria-label={t(video.label)} /><figcaption>{t(video.caption)}</figcaption></figure>)}
    </div>}
    {project.images?.length > 0 && <div className="additional-project-gallery">
      {project.images.map(image => <figure key={image.src}><img src={assetUrl(image.src)} alt={t(image.alt)} loading="lazy" width="1280" height="720" /><figcaption>{t(image.caption)}</figcaption></figure>)}
    </div>}
    {project.screenshots?.length > 0 && <ProjectGallery screenshots={project.screenshots} projectName={project.galleryName || project.title} galleryClass={project.galleryClass} />}
  </div>;
}
