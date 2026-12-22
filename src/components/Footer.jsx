import { FaGithub, FaLinkedin } from "react-icons/fa";
import { MdEmail } from "react-icons/md";

const linkedInUrl = "https://www.linkedin.com/in/samuel-sarfo-76797535a/";

export default function Footer() {
  return (
    <footer className="footer-section">
      <div className="footer-content">
        <p className="footer-name">Samuel Sarfo</p>
        <div className="socials">
          <a href="https://github.com/samuelSarfo123" aria-label="Samuel Sarfo on GitHub">
            <FaGithub aria-hidden="true" />
          </a>
          <a href={linkedInUrl} aria-label="Samuel Sarfo on LinkedIn">
            <FaLinkedin aria-hidden="true" />
          </a>
          <a href="mailto:sammysarfo07@gmail.com" aria-label="Email Samuel Sarfo">
            <MdEmail aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
