import React, { useState } from 'react';
import { ArrowUpRight, Check, Copy, Mail, MapPin, Phone } from 'lucide-react';
import { Reveal } from './Reveal';

const GithubIcon = ({ size = 16 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 .5C5.37.5 0 5.87 0 12.5c0 5.3 3.44 9.8 8.21 11.39.6.11.82-.26.82-.58v-2.03c-3.34.73-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.09-.75.08-.73.08-.73 1.21.09 1.84 1.24 1.84 1.24 1.07 1.84 2.81 1.31 3.5 1 .11-.78.42-1.31.76-1.61-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.13-.31-.54-1.53.12-3.18 0 0 1.01-.32 3.3 1.23.96-.27 1.98-.4 3-.41 1.02.01 2.04.14 3 .41 2.29-1.55 3.3-1.23 3.3-1.23.66 1.65.25 2.87.12 3.18.77.84 1.24 1.91 1.24 3.22 0 4.61-2.81 5.62-5.49 5.92.43.37.81 1.1.81 2.22v3.29c0 .32.22.7.82.58C20.57 22.29 24 17.8 24 12.5 24 5.87 18.63.5 12 .5z" />
  </svg>
);

const LinkedinIcon = ({ size = 16 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.07 2.07 0 1 1 0-4.13 2.07 2.07 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z" />
  </svg>
);

const EMAIL = 'chandan895121@gmail.com';
const PHONE_DISPLAY = '+91 89512 19251';
const PHONE_HREF = 'tel:+918951219251';
const GITHUB_URL = 'https://github.com/Chandan-1818';
const LINKEDIN_URL = 'https://www.linkedin.com/in/chandans269/';
const LOCATION = 'Bengaluru, India';

interface ContactRow {
  icon: React.ReactNode;
  label: string;
  value: string;
  href?: string;
  external?: boolean;
  copyable?: boolean;
}

const CONTACT_ROWS: ContactRow[] = [
  {
    icon: <Mail size={16} aria-hidden="true" />,
    label: 'Email',
    value: EMAIL,
    href: `mailto:${EMAIL}`,
    copyable: true,
  },
  {
    icon: <Phone size={16} aria-hidden="true" />,
    label: 'Phone',
    value: PHONE_DISPLAY,
    href: PHONE_HREF,
  },
  {
    icon: <GithubIcon size={16} />,
    label: 'GitHub',
    value: 'github.com/Chandan-1818',
    href: GITHUB_URL,
    external: true,
  },
  {
    icon: <LinkedinIcon size={16} />,
    label: 'LinkedIn',
    value: 'linkedin.com/in/chandans269',
    href: LINKEDIN_URL,
    external: true,
  },
  {
    icon: <MapPin size={16} aria-hidden="true" />,
    label: 'Location',
    value: LOCATION,
  },
];

export const Contact: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  return (
    <section id="contact" className="bg-[#080808] text-[#F5F5F5] py-20 sm:py-28">
      <div className="max-w-7xl mx-auto px-6 sm:px-10">
        <Reveal className="pb-8 border-b border-[#292929]">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#C81024] mb-4">
            05 / Contact
          </p>

          <p className="text-[15px] sm:text-base text-[#A3A3A3] leading-[1.7] max-w-2xl">
            I&apos;m interested in software development opportunities, internships, and
            collaborating on meaningful technical projects.
          </p>
        </Reveal>

        {/* Contact rows */}
        <Reveal delay={0.05}>
          <dl className="divide-y divide-[#292929] border-b border-[#292929]">
            {CONTACT_ROWS.map((row) => (
              <div
                key={row.label}
                className="py-5 sm:py-6 grid grid-cols-12 gap-3 items-center group"
              >
                <dt className="col-span-12 sm:col-span-3 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.16em] text-[#C81024]">
                  <span className="flex items-center justify-center w-9 h-9 border border-[#292929] group-hover:border-[#C81024] transition-colors">
                    {row.icon}
                  </span>
                  {row.label}
                </dt>
                <dd className="col-span-12 sm:col-span-7 text-lg sm:text-xl font-medium text-[#F5F5F5] break-all pl-12 sm:pl-0">
                  {row.href ? (
                    <a
                      href={row.href}
                      target={row.external ? '_blank' : undefined}
                      rel={row.external ? 'noopener noreferrer' : undefined}
                      className="hover:text-[#C81024] transition-colors"
                    >
                      {row.value}
                    </a>
                  ) : (
                    row.value
                  )}
                </dd>
                <dd className="col-span-12 sm:col-span-2 flex sm:justify-end items-center gap-5 pl-12 sm:pl-0">
                  {row.copyable ? (
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#A3A3A3] hover:text-[#F5F5F5] transition-colors cursor-pointer"
                      aria-label="Copy email address to clipboard"
                    >
                      {copied ? (
                        <>
                          <Check size={13} aria-hidden="true" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy size={13} aria-hidden="true" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  ) : row.external ? (
                    <a
                      href={row.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#C81024] hover:text-[#F5F5F5] transition-colors"
                    >
                      <span>Open</span>
                      <ArrowUpRight size={12} aria-hidden="true" />
                    </a>
                  ) : null}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>

        {/* Prominent action */}
        <Reveal delay={0.1} className="pt-10">
          <a
            href={`mailto:${EMAIL}`}
            className="inline-flex items-center gap-3 px-8 py-4 text-base font-semibold uppercase tracking-[0.1em] bg-[#C81024] text-[#F5F5F5] hover:bg-[#8F0B18] transition-colors"
          >
            <span>Send an Email</span>
            <ArrowUpRight size={18} aria-hidden="true" />
          </a>
        </Reveal>
      </div>
    </section>
  );
};
