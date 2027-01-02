import { useTranslation } from 'react-i18next';

const currentYear = new Date().getFullYear();

export function Footer() {
  const { t } = useTranslation();

  return (
    <footer className="c-footer">
      <div className="o-container c-footer__inner">
        <small>
          © {currentYear} Carlos Arce. {t('footer.rights')}
        </small>
        <div className="c-footer__links">
          <a
            href="https://github.com/carlosarce10"
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/carlos-arce-21b739235"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  );
}
