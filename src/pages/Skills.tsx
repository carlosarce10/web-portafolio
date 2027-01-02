import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Container } from '@/components/ui/Container';

export function Skills() {
  const { t } = useTranslation();
  const categories = t('skills.categories', { returnObjects: true }) as {
    title: string;
    items: string[];
  }[];

  return (
    <section className="o-section o-section--alt">
      <Container>
        <h2 className="o-section__title">{t('skills.title')}</h2>

        <div className="c-skills">
          {categories.map((category, idx) => (
            <motion.div
              key={category.title}
              className="c-skills__group"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.08, duration: 0.45 }}
            >
              <h3 className="c-skills__category">{category.title}</h3>
              <div className="c-skills__tags">
                {category.items.map((skill) => (
                  <span key={skill} className="c-skills__tag">
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
