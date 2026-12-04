import React, { useState } from 'react';
import { ArrowUpRight, Check, Copy } from 'lucide-react';
import { Reveal } from './Reveal';

const EMAIL = 'chandan895121@gmail.com';
const PHONE_DISPLAY = '+91 89512 19251';
const PHONE_HREF = 'tel:+918951219251';
const GITHUB_URL = 'https://github.com/Chandan-1818';
const LINKEDIN_URL = 'https://www.linkedin.com/in/chandans269/';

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
    <section id="contact" className="bg-[#192B38] text-[#F5F8FA] py-20 sm:py-28">
      <div className="max-w-6xl mx-auto px-6 sm:px-10">
        <Reveal className="pb-10 sm:pb-12 border-b border-[#2C4254]">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#8FB9D4] mb-4">
            06 / Contact
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
            <div className="lg:col-span-7">
              <h2 className="font-editorial font-normal text-4xl sm:text-5xl lg:text-[3.75rem] leading-[1.04] tracking-[-0.015em] text-[#F5F8FA]">
                Let&apos;s <span className="italic text-[#8FB9D4]">connect.</span>
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-[15px] sm:text-base text-[#D2E0E9] leading-[1.7]">
                Open to Java backend development and software engineering internship or fresher
                opportunities in Bengaluru.
              </p>
            </div>
          </div>
        </Reveal>

        {/* Four clean editorial contact entries — no form, no cards */}
        <Reveal delay={0.05}>
          <dl className="divide-y divide-[#2C4254] border-b border-[#2C4254]">
            {/* EMAIL */}
            <div className="py-6 sm:py-7 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 items-baseline">
              <dt className="md:col-span-3 font-mono text-xs uppercase tracking-[0.16em] text-[#8FB9D4]">
                Email
              </dt>
              <dd className="md:col-span-6 text-lg sm:text-xl font-medium text-[#F5F8FA] break-all">
                <a
                  href={`mailto:${EMAIL}`}
                  className="hover:text-[#8FB9D4] transition-colors"
                >
                  {EMAIL}
                </a>
              </dd>
              <dd className="md:col-span-3 flex flex-wrap md:justify-end items-center gap-5">
                <a
                  href={`mailto:${EMAIL}`}
                  className="editorial-link editorial-link-dark font-mono text-xs uppercase tracking-[0.14em] text-[#F5F8FA] hover:text-[#8FB9D4] transition-colors"
                >
                  <span>Email Me</span>
                  <ArrowUpRight size={12} aria-hidden="true" />
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.14em] text-[#8FB9D4] hover:text-[#F5F8FA] transition-colors cursor-pointer"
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
              </dd>
            </div>

            {/* PHONE */}
            <div className="py-6 sm:py-7 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 items-baseline">
              <dt className="md:col-span-3 font-mono text-xs uppercase tracking-[0.16em] text-[#8FB9D4]">
                Phone
              </dt>
              <dd className="md:col-span-6 text-lg sm:text-xl font-medium text-[#F5F8FA]">
                <a href={PHONE_HREF} className="hover:text-[#8FB9D4] transition-colors">
                  {PHONE_DISPLAY}
                </a>
              </dd>
              <dd className="md:col-span-3 flex md:justify-end">
                <a
                  href={PHONE_HREF}
                  className="editorial-link editorial-link-dark font-mono text-xs uppercase tracking-[0.14em] text-[#F5F8FA] hover:text-[#8FB9D4] transition-colors"
                >
                  <span>Call Me</span>
                  <ArrowUpRight size={12} aria-hidden="true" />
                </a>
              </dd>
            </div>

            {/* GITHUB */}
            <div className="py-6 sm:py-7 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 items-baseline">
              <dt className="md:col-span-3 font-mono text-xs uppercase tracking-[0.16em] text-[#8FB9D4]">
                GitHub
              </dt>
              <dd className="md:col-span-6 text-lg sm:text-xl font-medium text-[#F5F8FA]">
                <a
                  href={GITHUB_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#8FB9D4] transition-colors"
                >
                  github.com/Chandan-1818
                </a>
              </dd>
              <dd className="md:col-span-3 flex md:justify-end">
                <a
                  href={GITHUB_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="editorial-link editorial-link-dark font-mono text-xs uppercase tracking-[0.14em] text-[#F5F8FA] hover:text-[#8FB9D4] transition-colors"
                >
                  <span>View GitHub</span>
                  <ArrowUpRight size={12} aria-hidden="true" />
                </a>
              </dd>
            </div>

            {/* LINKEDIN */}
            <div className="py-6 sm:py-7 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 items-baseline">
              <dt className="md:col-span-3 font-mono text-xs uppercase tracking-[0.16em] text-[#8FB9D4]">
                LinkedIn
              </dt>
              <dd className="md:col-span-6 text-lg sm:text-xl font-medium text-[#F5F8FA]">
                <a
                  href={LINKEDIN_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#8FB9D4] transition-colors"
                >
                  linkedin.com/in/chandans269
                </a>
              </dd>
              <dd className="md:col-span-3 flex md:justify-end">
                <a
                  href={LINKEDIN_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="editorial-link editorial-link-dark font-mono text-xs uppercase tracking-[0.14em] text-[#F5F8FA] hover:text-[#8FB9D4] transition-colors"
                >
                  <span>Connect on LinkedIn</span>
                  <ArrowUpRight size={12} aria-hidden="true" />
                </a>
              </dd>
            </div>
          </dl>
        </Reveal>
      </div>
    </section>
  );
};
