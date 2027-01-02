import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';

const jobTags: Record<string, string[]> = {
  ikusi: [
    'Vue 3',
    'TypeScript',
    'Pinia',
    'Vuetify 3',
    'Vitest',
    'Playwright',
    'GitHub Actions',
    'Claude Code',
    'BEMIT',
  ],
  taag: [
    'Vue 2',
    'Vuetify',
    'Vuex',
    'Vue Router',
    'Axios',
    'i18n',
    'Figma',
    'Postman',
  ],
  tdm: [
    'Vue 2',
    'TypeScript',
    'Node.js',
    'Express',
    'PostgreSQL',
    'Clean Architecture',
    'MVC',
    'Bitbucket',
  ],
  exos: ['Quasar', 'Vue', 'Vuelidate', 'Axios', 'Scrum'],
  planisimple: [
    'React',
    'TypeScript',
    'TanStack Query',
    'Zod',
    'React Aria',
    'OpenAPI',
    'Vitest',
    'Playwright',
    'axe',
  ],
  brimmer: [
    'Vue 3',
    'TypeScript',
    'Firebase',
    'Node.js',
    'PostgreSQL',
    'WCAG AA',
  ],
  wotafak: ['n8n', 'Meta Graph API', 'MCP', 'WhatsApp', 'E-commerce'],
  freelance: [
    'Figma',
    'Branding',
    'IA Generativa',
    'Identidad Visual',
    'Diseño Publicitario',
  ],
  agent: ['OpenClaw', 'DeepSeek', 'Telegram', 'Obsidian', 'Zettelkasten'],
  shorts: ['Python', 'whisper.cpp', 'ffmpeg', 'Google Drive'],
};

type JobGroup = { title?: string; desc?: string; items: string[] };

type TimelineProps = { title: string; jobs: readonly string[] };

const workJobs = ['ikusi', 'taag', 'tdm', 'exos'] as const;
const ventureJobs = [
  'planisimple',
  'brimmer',
  'wotafak',
  'freelance',
  'agent',
  'shorts',
] as const;

function Timeline({ title, jobs }: TimelineProps) {
  const { t } = useTranslation();

  return (
    <div>
      <h3 className="c-section-heading">{title}</h3>

      <div className="c-timeline">
        {jobs.map((job, index) => (
          <motion.div
            key={job}
            className="c-timeline__item"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
          >
            <div className="c-timeline__dot">
              {String(index + 1).padStart(2, '0')}
            </div>

            <div className="c-timeline__card">
              <div className="c-timeline__header">
                <h4 className="c-timeline__role">
                  {t(`experience.jobs.${job}.role`)}
                </h4>
                <span className="c-timeline__date">
                  {t(`experience.jobs.${job}.date`)}
                </span>
              </div>

              <p className="c-timeline__company">
                {t(`experience.jobs.${job}.company`)}
              </p>

              {(
                t(`experience.jobs.${job}.groups`, {
                  returnObjects: true,
                }) as JobGroup[]
              ).map((group) => (
                <div key={group.title ?? job} className="c-timeline__group">
                  {group.title && (
                    <h5 className="c-timeline__group-title">{group.title}</h5>
                  )}
                  {group.desc && (
                    <p className="c-timeline__desc">{group.desc}</p>
                  )}
                  <ul className="c-timeline__list">
                    {group.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}

              <div className="c-timeline__tags">
                {jobTags[job].map((tag) => (
                  <span key={tag} className="c-timeline__tag">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

export function Experience() {
  const { t } = useTranslation();

  return (
    <>
      <Timeline title={t('experience.title')} jobs={workJobs} />
      <div className="c-content-panel__section">
        <Timeline title={t('experience.venturesTitle')} jobs={ventureJobs} />
      </div>
    </>
  );
}
