import React, { useEffect, useState } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import { certificatesData, type Certificate, type CertificateCategory } from '../data/certificatesData';
import { Reveal } from './Reveal';

type FilterType = 'all' | CertificateCategory;

const isPdfAsset = (url: string) => url.toLowerCase().endsWith('.pdf');

export const Certifications: React.FC = () => {
  const [filter, setFilter] = useState<FilterType>('all');
  const [modalCert, setModalCert] = useState<Certificate | null>(null);

  const filteredCertificates =
    filter === 'all'
      ? certificatesData
      : certificatesData.filter((cert) => cert.category === filter);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setModalCert(null);
      }
    };
    if (modalCert) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [modalCert]);

  const filterTabs: { id: FilterType; label: string; count: number }[] = [
    { id: 'all', label: 'All', count: certificatesData.length },
    {
      id: 'professional',
      label: 'Career & Professional',
      count: certificatesData.filter((c) => c.category === 'professional').length,
    },
    {
      id: 'cloud',
      label: 'Cloud & Serverless',
      count: certificatesData.filter((c) => c.category === 'cloud').length,
    },
    {
      id: 'ai',
      label: 'AI & Data Training',
      count: certificatesData.filter((c) => c.category === 'ai').length,
    },
  ];

  const handleViewCertificate = (cert: Certificate) => {
    if (isPdfAsset(cert.imageUrl)) {
      window.open(encodeURI(cert.imageUrl), '_blank', 'noopener,noreferrer');
      return;
    }
    setModalCert(cert);
  };

  return (
    <section
      id="certifications"
      className="bg-[#111111] text-[#F5F5F5] py-20 sm:py-28 border-b border-[#292929]"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-10">
        {/* Section header & category filter */}
        <Reveal className="pb-8 border-b border-[#292929] flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="flex items-baseline gap-4">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#C81024]">
              03 / Credentials
            </span>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl tracking-wide">
              CERTIFICATIONS
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter certificates by category"
            className="flex flex-wrap items-center gap-x-6 gap-y-2"
          >
            {filterTabs.map((tab) => {
              const isSelected = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setFilter(tab.id)}
                  className={`pb-1.5 text-[12px] font-medium uppercase tracking-[0.12em] transition-colors border-b-2 cursor-pointer ${
                    isSelected
                      ? 'border-[#C81024] text-[#F5F5F5]'
                      : 'border-transparent text-[#A3A3A3] hover:text-[#F5F5F5]'
                  }`}
                >
                  {tab.label}{' '}
                  <span className="font-mono text-[11px] text-[#666666]">({tab.count})</span>
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Credential list */}
        <Reveal delay={0.05}>
          <ol className="divide-y divide-[#292929] border-b border-[#292929]">
            {filteredCertificates.map((cert, index) => {
              const displayNumber = String(index + 1).padStart(2, '0');
              return (
                <li
                  key={cert.id}
                  className="py-6 sm:py-7 grid grid-cols-1 lg:grid-cols-12 gap-3 lg:gap-6 items-baseline transition-colors hover:bg-[#080808] px-3 -mx-3"
                >
                  <div className="lg:col-span-5 flex items-baseline gap-4">
                    <span className="font-display text-3xl sm:text-4xl leading-none text-[#C81024] shrink-0">
                      {displayNumber}
                    </span>
                    <div>
                      <h3 className="font-display text-xl sm:text-2xl tracking-wide leading-snug text-[#F5F5F5]">
                        {cert.title}
                      </h3>
                      {cert.details && (
                        <p className="mt-1 text-xs text-[#A3A3A3] leading-relaxed">
                          {cert.details}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="lg:col-span-3 pl-12 lg:pl-0 text-sm text-[#F5F5F5]">
                    {cert.issuer}
                  </div>

                  <div className="lg:col-span-2 pl-12 lg:pl-0 font-mono text-xs text-[#A3A3A3]">
                    {cert.issueDate}
                  </div>

                  <div className="lg:col-span-2 pl-12 lg:pl-0 lg:text-right flex flex-wrap lg:justify-end items-center gap-4">
                    <button
                      type="button"
                      onClick={() => handleViewCertificate(cert)}
                      className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#F5F5F5] hover:text-[#C81024] transition-colors cursor-pointer"
                      aria-label={`View certificate for ${cert.title}`}
                    >
                      <span>View</span>
                      <ArrowUpRight size={12} aria-hidden="true" />
                    </button>
                  </div>
                </li>
              );
            })}
          </ol>

          <p className="mt-6 text-xs text-[#A3A3A3] leading-relaxed">
            Additional training listed on resume: Oracle Java Foundation Training &amp; Assessment,
            Oracle Database Explorer, and Oracle AI for You (badges).
          </p>
        </Reveal>
      </div>

      {/* Certificate Lightbox */}
      {modalCert && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="certificate-modal-title"
          className="fixed inset-0 z-50 bg-[#080808]/95 flex items-center justify-center p-4 sm:p-8"
          onClick={() => setModalCert(null)}
        >
          <div
            className="bg-[#111111] text-[#F5F5F5] border border-[#292929] max-w-4xl w-full max-h-[92vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 px-6 py-4 border-b border-[#292929]">
              <div>
                <h3 id="certificate-modal-title" className="font-display text-2xl tracking-wide">
                  {modalCert.title}
                </h3>
                <p className="text-xs text-[#A3A3A3]">
                  {modalCert.issuer} · {modalCert.issueDate}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setModalCert(null)}
                aria-label="Close certificate view"
                className="p-2 text-[#F5F5F5] hover:text-[#C81024] transition-colors cursor-pointer"
              >
                <X size={20} aria-hidden="true" />
              </button>
            </div>

            <div className="p-5 sm:p-8 bg-[#080808]">
              <img
                src={encodeURI(modalCert.imageUrl)}
                alt={`${modalCert.title} certificate issued by ${modalCert.issuer}`}
                className="w-full h-auto max-h-[68vh] object-contain mx-auto block"
              />
            </div>

            <div className="px-6 py-4 border-t border-[#292929] flex flex-wrap items-center justify-between gap-4 text-xs">
              <div className="space-y-1 text-[#A3A3A3]">
                {modalCert.details && <p>{modalCert.details}</p>}
                {modalCert.credentialId && (
                  <p className="font-mono text-[11px] break-all">{modalCert.credentialId}</p>
                )}
              </div>

              <div className="flex items-center gap-6 font-mono text-[11px] uppercase tracking-[0.14em]">
                <a
                  href={encodeURI(modalCert.imageUrl)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#F5F5F5] hover:text-[#C81024] transition-colors"
                >
                  <span>Open Original</span>
                  <ArrowUpRight size={12} aria-hidden="true" />
                </a>
                {modalCert.verifyUrl && (
                  <a
                    href={modalCert.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[#C81024] hover:text-[#F5F5F5] transition-colors"
                  >
                    <span>Verify</span>
                    <ArrowUpRight size={12} aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
