import { useState } from 'react';
import { Check, Container, Copy, ExternalLink, Github, Linkedin, MessageCircle } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

export function ContactFooter() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${PROFILE.contact.email}`;
    }
  };

  return (
    <>
      <section id="contato" className="section">
        <div className="container">
          <div className="card contact-card">
            <div>
              <span className="section-eyebrow">// 06. Contato</span>
              <h2 className="section-title" style={{ maxWidth: '700px' }}>
                {PROFILE.contact.cta}
              </h2>
            </div>

            <div className="contact-links">
              <button type="button" className="contact-channel" onClick={handleCopyEmail}>
                <div>
                  <span className="contact-channel-label">E-mail (clique para copiar)</span>
                  <span className="contact-channel-value">
                    {copied ? 'Copiado para área de transferência!' : PROFILE.contact.email}
                  </span>
                </div>
                {copied ? <Check size={17} color="var(--accent-emerald)" /> : <Copy size={17} />}
              </button>

              <a
                href={PROFILE.contact.linkedin}
                target="_blank"
                rel="noreferrer"
                className="contact-channel"
              >
                <div>
                  <span className="contact-channel-label">LinkedIn</span>
                  <span className="contact-channel-value">/in/eduardo-de-andrade</span>
                </div>
                <Linkedin size={17} />
              </a>

              <a
                href={PROFILE.contact.github}
                target="_blank"
                rel="noreferrer"
                className="contact-channel"
              >
                <div>
                  <span className="contact-channel-label">GitHub</span>
                  <span className="contact-channel-value">@eduandrade2903</span>
                </div>
                <Github size={17} />
              </a>

              <a
                href={PROFILE.contact.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="contact-channel"
              >
                <div>
                  <span className="contact-channel-label">WhatsApp / Telefone</span>
                  <span className="contact-channel-value">{PROFILE.contact.whatsappDisplay}</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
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
            © {new Date().getFullYear()} {PROFILE.name}. Todos os direitos reservados.
          </span>

          <div className="infra-seal">
            <Container size={15} color="var(--accent-emerald)" aria-hidden="true" />
            <span>{PROFILE.footerSeal}</span>
          </div>
        </div>
      </footer>
    </>
  );
}
