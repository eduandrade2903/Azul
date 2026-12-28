import { useState } from 'react';
import { Check, Container, Copy, ExternalLink, Github, Linkedin, MessageCircle } from 'lucide-react';
import { CONTACT_INFO, Lang, PORTFOLIO_DATA } from '../data/portfolio';

interface ContactFooterProps {
  lang: Lang;
}

export function ContactFooter({ lang }: ContactFooterProps) {
  const [copied, setCopied] = useState(false);
  const { profile, ui } = PORTFOLIO_DATA[lang];

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_INFO.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${CONTACT_INFO.email}`;
    }
  };

  return (
    <>
      <section id="contato" className="section">
        <div className="container">
          <div className="card contact-card">
            <div>
              <h2 className="section-title contact-heading">{profile.contactCta}</h2>
            </div>

            <div className="contact-links">
              <button
                type="button"
                className="contact-channel"
                onClick={handleCopyEmail}
                aria-live="polite"
              >
                <div>
                  <span className="contact-channel-label">{ui.emailLabel}</span>
                  <span className="contact-channel-value">
                    {copied ? ui.emailCopied : CONTACT_INFO.email}
                  </span>
                </div>
                {copied ? (
                  <Check size={17} color="var(--accent-emerald)" aria-hidden="true" />
                ) : (
                  <Copy size={17} aria-hidden="true" />
                )}
              </button>

              <a
                href={CONTACT_INFO.linkedin}
                target="_blank"
                rel="noreferrer"
                className="contact-channel"
              >
                <div>
                  <span className="contact-channel-label">LinkedIn</span>
                  <span className="contact-channel-value">{CONTACT_INFO.linkedinDisplay}</span>
                </div>
                <Linkedin size={17} aria-hidden="true" />
              </a>

              <a
                href={CONTACT_INFO.github}
                target="_blank"
                rel="noreferrer"
                className="contact-channel"
              >
                <div>
                  <span className="contact-channel-label">GitHub</span>
                  <span className="contact-channel-value">{CONTACT_INFO.githubDisplay}</span>
                </div>
                <Github size={17} aria-hidden="true" />
              </a>

              <a
                href={CONTACT_INFO.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="contact-channel"
              >
                <div>
                  <span className="contact-channel-label">{ui.whatsappLabel}</span>
                  <span className="contact-channel-value">{CONTACT_INFO.whatsappDisplay}</span>
                </div>
                <div className="contact-icon-pair" aria-hidden="true">
                  <MessageCircle size={17} />
                  <ExternalLink size={13} />
                </div>
              </a>
            </div>
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <div className="container footer-inner">
          <span>
            © {new Date().getFullYear()} {profile.name}. {ui.rightsReserved}
          </span>

          <div className="infra-seal">
            <Container size={15} color="var(--accent-emerald)" aria-hidden="true" />
            <span>{profile.footerSeal}</span>
          </div>
        </div>
      </footer>
    </>
  );
}
