import React, { useState } from 'react';
import { ArrowUpRight, Check, Copy } from 'lucide-react';

const EMAIL = 'chandan895121@gmail.com';
const PHONE_DISPLAY = '+91 89512 19251';
const PHONE_HREF = 'tel:+918951219251';

export const Contact: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  return (
    <section
      id="contact"
      className="bg-[#F5F3EE] dark:bg-[#191916] text-[#191916] dark:text-[#F5F3EE] py-20 sm:py-24"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          <div className="lg:col-span-5">
            <p className="font-mono text-xs uppercase tracking-widest text-[#806747] dark:text-[#C4A47C]">
              07 / Contact
            </p>
            <h2 className="mt-3 font-editorial text-3xl sm:text-4xl font-medium tracking-tight">
              Get in touch
            </h2>
            <p className="mt-4 text-base text-[#5E5A52] dark:text-[#B2ADA3] leading-relaxed">
              Seeking Java backend and software development internship or fresher opportunities in
              Bengaluru. Feel free to reach out directly via email or LinkedIn.
            </p>

            <div className="mt-8">
              <a
                href={`mailto:${EMAIL}`}
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium bg-[#191916] text-[#F5F3EE] dark:bg-[#F5F3EE] dark:text-[#191916] hover:bg-[#806747] dark:hover:bg-[#C4A47C] transition-colors"
              >
                <span>Email Chandan</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <dl className="divide-y divide-[#D8D2C7] dark:divide-[#2E2D28] border-t border-b border-[#D8D2C7] dark:border-[#2E2D28]">
              <div className="py-5 grid grid-cols-1 sm:grid-cols-12 gap-2 items-center">
                <dt className="sm:col-span-4 font-mono text-xs uppercase tracking-wider text-[#77736B] dark:text-[#B2ADA3]">
                  Email
                </dt>
                <dd className="sm:col-span-8 flex flex-wrap items-center justify-between gap-3">
                  <a
                    href={`mailto:${EMAIL}`}
                    className="text-base font-medium text-[#191916] dark:text-[#F5F3EE] hover:text-[#806747] dark:hover:text-[#C4A47C] underline underline-offset-4 transition-colors break-all"
                  >
                    {EMAIL}
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-[#5E5A52] dark:text-[#B2ADA3] hover:text-[#191916] dark:hover:text-[#F5F3EE] transition-colors cursor-pointer"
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

              <div className="py-5 grid grid-cols-1 sm:grid-cols-12 gap-2 items-center">
                <dt className="sm:col-span-4 font-mono text-xs uppercase tracking-wider text-[#77736B] dark:text-[#B2ADA3]">
                  Phone
                </dt>
                <dd className="sm:col-span-8">
                  <a
                    href={PHONE_HREF}
                    className="text-base font-medium text-[#191916] dark:text-[#F5F3EE] hover:text-[#806747] dark:hover:text-[#C4A47C] transition-colors"
                  >
                    {PHONE_DISPLAY}
                  </a>
                </dd>
              </div>

              <div className="py-5 grid grid-cols-1 sm:grid-cols-12 gap-2 items-center">
                <dt className="sm:col-span-4 font-mono text-xs uppercase tracking-wider text-[#77736B] dark:text-[#B2ADA3]">
                  Location
                </dt>
                <dd className="sm:col-span-8 text-base text-[#191916] dark:text-[#F5F3EE]">
                  Bangalore, Karnataka, India
                </dd>
              </div>

              <div className="py-5 grid grid-cols-1 sm:grid-cols-12 gap-2 items-center">
                <dt className="sm:col-span-4 font-mono text-xs uppercase tracking-wider text-[#77736B] dark:text-[#B2ADA3]">
                  GitHub
                </dt>
                <dd className="sm:col-span-8">
                  <a
                    href="https://github.com/Chandan-1818"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-base font-medium text-[#191916] dark:text-[#F5F3EE] hover:text-[#806747] dark:hover:text-[#C4A47C] underline underline-offset-4 transition-colors"
                  >
                    <span>github.com/Chandan-1818</span>
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                </dd>
              </div>

              <div className="py-5 grid grid-cols-1 sm:grid-cols-12 gap-2 items-center">
                <dt className="sm:col-span-4 font-mono text-xs uppercase tracking-wider text-[#77736B] dark:text-[#B2ADA3]">
                  LinkedIn
                </dt>
                <dd className="sm:col-span-8">
                  <a
                    href="https://linkedin.com/in/chandans269"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-base font-medium text-[#191916] dark:text-[#F5F3EE] hover:text-[#806747] dark:hover:text-[#C4A47C] underline underline-offset-4 transition-colors"
                  >
                    <span>linkedin.com/in/chandans269</span>
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
};
