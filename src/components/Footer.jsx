import { FiGithub, FiLinkedin, FiTwitter, FiMail } from 'react-icons/fi';

const Footer = () => {
  return (
    <footer className="py-8 bg-dark text-center">
      <div className="flex justify-center gap-6 mb-6">
        <a href="https://github.com/harshit200615" target="_blank" rel="noopener noreferrer" className="text-text-muted hover:text-primary transition-colors" aria-label="GitHub">
          <FiGithub size={24} />
        </a>
        <a href="https://www.linkedin.com/in/harshitkumar77/" target="_blank" rel="noopener noreferrer" className="text-text-muted hover:text-primary transition-colors" aria-label="LinkedIn">
          <FiLinkedin size={24} />
        </a>
        <a href="mailto:harshitkumarramadevu77@gmail.com" className="text-text-muted hover:text-primary transition-colors" aria-label="Email">
          <FiMail size={24} />
        </a>
      </div>
      <p className="text-text-muted text-sm">
        Designed & Built by Harshit Kumar Ramadevu
      </p>
      <p className="text-gray-600 text-xs mt-2">
        © {new Date().getFullYear()} All rights reserved.
      </p>
    </footer>
  );
};

export default Footer;
