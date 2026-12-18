import { useState, type FormEvent } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { SITE } from '../data/portfolio';
import { Navbar } from '../components/Navbar';
import { SocialIcon } from '../components/SocialIcon';
import { Reveal } from '../components/Reveal';
import { Footer } from '../components/Footer';

export function ContactPage() {
  const [name, setName] = useState('');
  const [jobTitle, setJobTitle] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
    setName('');
    setJobTitle('');
    setEmail('');
    setMessage('');
  };

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--fg)] flex flex-col">
      <Navbar variant="dark" />

      <main className="flex-1 max-w-[1440px] w-full mx-auto px-5 pt-10 md:pt-16 pb-24 md:pb-32">
        <Reveal>
          <h1 className="m-0 text-[52px] sm:text-[84px] lg:text-[128px] font-semibold leading-[0.95] tracking-[-0.04em] text-[var(--fg)] mb-12 md:mb-16">
            Fale Comigo
          </h1>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 items-start">
          {/* Left: Form */}
          <Reveal className="lg:col-span-7 flex flex-col gap-8" delay={0.05}>
            <h2 className="m-0 text-lead text-[var(--fg)]">
              Conte-me sobre sua ideia. Eu cuido do resto.
            </h2>

            {submitted && (
              <div
                role="status"
                className="flex items-start gap-3 p-5 rounded-[16px] border border-[var(--accent)] bg-[var(--accent)]/5 text-[var(--fg)]"
              >
                <CheckCircle2 className="w-5 h-5 text-[var(--accent)] shrink-0 mt-0.5" />
                <div className="flex flex-col gap-1">
                  <strong className="font-semibold text-[16px]">
                    Mensagem enviada com sucesso!
                  </strong>
                  <span className="text-[15px] text-[var(--muted)]">
                    Obrigado pelo contato. Responderei em breve para conversarmos sobre o seu projeto.
                  </span>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} className="flex flex-col gap-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <input
                  type="text"
                  required
                  name="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Seu nome"
                  aria-label="Seu nome"
                  className="w-full px-0 py-3.5 rounded-none border-0 border-b border-[var(--border)] bg-transparent text-[16px] text-[var(--fg)] placeholder:text-[var(--muted)] focus:outline-none focus:border-[var(--accent)] transition-colors"
                />
                <input
                  type="text"
                  name="jobTitle"
                  value={jobTitle}
                  onChange={(e) => setJobTitle(e.target.value)}
                  placeholder="Cargo"
                  aria-label="Cargo"
                  className="w-full px-0 py-3.5 rounded-none border-0 border-b border-[var(--border)] bg-transparent text-[16px] text-[var(--fg)] placeholder:text-[var(--muted)] focus:outline-none focus:border-[var(--accent)] transition-colors"
                />
              </div>

              <input
                type="email"
                required
                name="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="E-mail"
                aria-label="E-mail"
                className="w-full px-0 py-3.5 rounded-none border-0 border-b border-[var(--border)] bg-transparent text-[16px] text-[var(--fg)] placeholder:text-[var(--muted)] focus:outline-none focus:border-[var(--accent)] transition-colors"
              />

              <textarea
                required
                name="message"
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Mensagem"
                aria-label="Mensagem"
                className="w-full px-0 py-3.5 rounded-none border-0 border-b border-[var(--border)] bg-transparent text-[16px] text-[var(--fg)] placeholder:text-[var(--muted)] focus:outline-none focus:border-[var(--accent)] transition-colors resize-y"
              />

              <div className="pt-4">
                <button
                  type="submit"
                  className="rounded-full bg-[var(--fg)] text-[var(--bg)] px-10 py-4 text-[16px] font-medium border-0 cursor-pointer transition-colors duration-300 hover:bg-[var(--accent)] hover:text-[#121111]"
                >
                  Enviar Mensagem
                </button>
              </div>
            </form>
          </Reveal>

          {/* Right: Direct Contact */}
          <Reveal className="lg:col-span-5 flex flex-col gap-10 lg:pl-8 lg:border-l lg:border-[var(--border)]" delay={0.12}>
            <div className="flex flex-col gap-4 text-[16px] md:text-[18px] leading-[1.5]">
              <p className="m-0">
                <strong className="font-semibold text-[var(--fg)] block mb-1">
                  Escritório:
                </strong>
                <span className="text-[var(--muted)]">{SITE.office}</span>
              </p>

              <p className="m-0">
                <strong className="font-semibold text-[var(--fg)] block mb-1">
                  E-mail:
                </strong>
                <a
                  href={`mailto:${SITE.email}`}
                  className="text-[var(--muted)] no-underline hover:text-[var(--accent)] transition-colors"
                >
                  {SITE.email}
                </a>
              </p>

              <p className="m-0">
                <strong className="font-semibold text-[var(--fg)] block mb-1">
                  Telefone:
                </strong>
                <a
                  href={SITE.phoneHref}
                  className="text-[var(--muted)] no-underline hover:text-[var(--accent)] transition-colors"
                >
                  {SITE.phone}
                </a>
              </p>
            </div>

            <div className="flex flex-col gap-3">
              <span className="font-mono-dm text-[14px] uppercase tracking-wider text-[var(--muted)]">
                Redes Sociais
              </span>
              {SITE.socials.map((s) => (
                <a
                  key={s.label}
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 text-[16px] md:text-[18px] text-[var(--fg)] no-underline hover:text-[var(--accent)] transition-colors w-fit"
                >
                  <SocialIcon name={s.icon} className="w-4 h-4 shrink-0" />
                  <span>{s.label}</span>
                </a>
              ))}
            </div>
          </Reveal>
        </div>
      </main>

      <Footer />
    </div>
  );
}
