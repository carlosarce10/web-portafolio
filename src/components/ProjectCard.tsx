import { motion } from 'framer-motion';
import React from 'react';
import { useTranslation } from 'react-i18next';
import { Button } from './ui/Button';

export type Project = {
  id: number;
  i18nKey: string;
  img: string;
  tags: string[];
  link?: string;
  github?: string;
};

type Props = { project: Project; delay?: number };

export function ProjectCard({ project, delay = 0 }: Props) {
  const { t } = useTranslation();
  const cardRef = React.useRef<HTMLDivElement | null>(null);
  const [tilt, setTilt] = React.useState({ rx: 0, ry: 0 });

  function onMove(e: React.MouseEvent) {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width; // 0..1
    const py = (e.clientY - rect.top) / rect.height; // 0..1
    const ry = (px - 0.5) * 2; // -1..1
    const rx = (0.5 - py) * 2; // -1..1
    const max = 6; // deg
    setTilt({ rx: rx * max, ry: ry * max });
  }

  function onLeave() {
    setTilt({ rx: 0, ry: 0 });
  }

  return (
    <motion.article
      ref={cardRef}
      className="c-card"
      style={{
        transform: `translateZ(0) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
      }}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      whileHover={{ y: -8, boxShadow: 'var(--shadow-lg)' }}
      whileTap={{ scale: 0.98 }}
      transition={{ delay, duration: 0.5 }}
    >
      <div className="c-card__media">
        <img
          src={project.img}
          alt={t(`projects.${project.i18nKey}.title`)}
          className="c-card__image"
        />
        <div className="c-card__overlay">
          {project.link && (
            <Button
              onClick={() => window.open(project.link, '_blank')}
              variant="primary"
              size="sm"
            >
              Demo
            </Button>
          )}
          {project.github && (
            <Button
              onClick={() => window.open(project.github, '_blank')}
              variant="secondary"
              size="sm"
            >
              GitHub
            </Button>
          )}
        </div>
      </div>

      <div className="c-card__body">
        <h3 className="c-card__title">
          {t(`projects.${project.i18nKey}.title`)}
        </h3>
        <p className="c-card__desc">{t(`projects.${project.i18nKey}.desc`)}</p>
        <div className="c-card__tags">
          {project.tags.map((tag) => (
            <span key={tag} className="c-card__tag">
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.article>
  );
}
