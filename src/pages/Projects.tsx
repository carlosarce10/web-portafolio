import React from 'react';
import { useTranslation } from 'react-i18next';
import { ProjectCard } from '@/components/ProjectCard';
import { Container } from '@/components/ui/Container';
import { projects } from '@/utils/projects';

export function Projects() {
  const { t } = useTranslation();
  return (
    <section className="o-section">
      <Container>
        <h2 className="o-section__title">{t('nav.projects')}</h2>
        <div className="c-project-grid">
          {projects.map((p, i) => (
            <ProjectCard key={p.id} project={p} delay={i * 0.08} />
          ))}
        </div>
      </Container>
    </section>
  );
}
