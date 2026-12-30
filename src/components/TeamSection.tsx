import { Globe, MessageCircle } from 'lucide-react';
import { useSiteConfig } from '../config/context';
import { useLanguage } from '../i18n/useLanguage';

export function TeamSection() {
  const { team, contact, identity } = useSiteConfig();
  const { t } = useLanguage();

  if (team.length === 0) return null;

  return (
    <section id="staff" className="scroll-mt-20 py-16 sm:py-22">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono-data text-[11px] uppercase tracking-[0.14em] text-accent">
            {t.sections.staffEyebrow}
          </p>
          <h2 className="mt-2 font-display text-3xl font-semibold sm:text-4xl">
            {t.sections.staffHeading}
          </h2>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {team.map((member) => {
            const waUrl = `https://wa.me/${contact.whatsappDigits}?text=${encodeURIComponent(
              `Hello ${identity.name}, I would like to book with ${member.name}.`,
            )}`;
            return (
              <article
                key={member.id}
                className="themed-card flex flex-col gap-5 p-6 sm:flex-row sm:items-start sm:p-7"
              >
                {member.photoPath ? (
                  <img
                    src={member.photoPath}
                    alt={`${member.name} — ${member.role}`}
                    loading="lazy"
                    decoding="async"
                    className="h-28 w-24 shrink-0 rounded-xl border border-hairline object-cover object-top"
                  />
                ) : (
                  <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-2xl border border-hairline bg-tint font-display text-2xl font-semibold text-ink">
                    {member.initials}
                  </div>
                )}

                <div className="min-w-0 flex-1">
                  <h3 className="font-display text-2xl font-semibold text-ink">{member.name}</h3>
                  <p className="mt-0.5 text-sm font-medium text-accent">{member.role}</p>
                  <p className="mt-1 font-mono-data text-xs text-muted">
                    {member.credentials} · {member.experienceYears} {t.labels.yearsExp}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-body">{member.bio}</p>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-hairline pt-4">
                    <span className="inline-flex items-center gap-1.5 text-xs text-muted">
                      <Globe className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                      {member.languages.join(' · ')}
                    </span>
                    <a
                      href={waUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-accent hover:text-accent-dark"
                    >
                      <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                      {t.labels.whatsapp}
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
