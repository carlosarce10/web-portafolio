import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';

export function Education() {
  const { t } = useTranslation();

  return (
    <div className="c-content-panel__section">
      <h3 className="c-section-heading">{t('education.title')}</h3>
      <motion.div
        className="c-education-card"
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <div>
          <h4 className="c-education-card__degree">{t('education.degree')}</h4>
          <p className="c-education-card__school">{t('education.school')}</p>
        </div>
        <span className="c-education-card__badge">{t('education.date')}</span>
      </motion.div>

      <h3 className="c-section-heading c-section-heading--compact">
        {t('education.languagesTitle')}
      </h3>
      <p className="c-content-panel__note">{t('education.languages')}</p>
    </div>
  );
}
