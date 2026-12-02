import React, { useEffect, useState } from 'react';
import { ArrowUpRight, Maximize2, X } from 'lucide-react';
import { certificatesData, type Certificate, type CertificateCategory } from '../data/certificatesData';

type FilterType = 'all' | CertificateCategory;

export const Certifications: React.FC = () => {
  const [filter, setFilter] = useState<FilterType>('all');
  const [activeId, setActiveId] = useState<string>(certificatesData[0].id);
  const [modalCert, setModalCert] = useState<Certificate | null>(null);

  const filteredCertificates =
    filter === 'all'
      ? certificatesData
      : certificatesData.filter((cert) => cert.category === filter);

  const activeCertificate =
    filteredCertificates.find((c) => c.id === activeId) ?? filteredCertificates[0];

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
    { id: 'all', label: 'All Certificates', count: certificatesData.length },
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

  return (
    <section
      id="certifications"
      className="bg-[#EAE6DD] dark:bg-[#201F1B] text-[#191916] dark:text-[#F5F3EE] py-20 sm:py-24 border-b border-[#D8D2C7] dark:border-[#2E2D28]"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        {/* Section header & category filter */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#D8D2C7] dark:border-[#2E2D28]">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-[#806747] dark:text-[#C4A47C]">
              05 / Certifications &amp; Training
            </p>
            <h2 className="mt-3 font-editorial text-3xl sm:text-4xl font-medium tracking-tight">
              Verified Credentials
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter certificates by category"
            className="flex flex-wrap items-center gap-6"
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
                  className={`pb-1.5 text-sm transition-colors border-b-2 cursor-pointer ${
                    isSelected
                      ? 'border-[#806747] dark:border-[#C4A47C] text-[#191916] dark:text-[#F5F3EE] font-medium'
                      : 'border-transparent text-[#5E5A52] dark:text-[#B2ADA3] hover:text-[#191916] dark:hover:text-[#F5F3EE]'
                  }`}
                >
                  {tab.label}{' '}
                  <span className="font-mono text-xs text-[#77736B] dark:text-[#B2ADA3]">
                    ({tab.count})
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Editorial Split Layout: Index on Left, Uncropped Preview on Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 pt-8 items-start">
          {/* Certificate List */}
          <div className="lg:col-span-7">
            <ol className="divide-y divide-[#D8D2C7] dark:divide-[#2E2D28] border-b border-[#D8D2C7] dark:border-[#2E2D28]">
              {filteredCertificates.map((cert, index) => {
                const isSelected = activeCertificate?.id === cert.id;
                const displayNumber = String(index + 1).padStart(2, '0');

                return (
                  <li key={cert.id} className="py-4 sm:py-5">
                    <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => setActiveId(cert.id)}
                        className="text-left flex items-baseline gap-4 group cursor-pointer flex-1"
                      >
                        <span
                          className={`font-mono text-xs shrink-0 ${
                            isSelected
                              ? 'text-[#806747] dark:text-[#C4A47C] font-medium'
                              : 'text-[#77736B] dark:text-[#B2ADA3]'
                          }`}
                        >
                          {displayNumber}
                        </span>
                        <div>
                          <span
                            className={`text-base font-medium block transition-colors ${
                              isSelected
                                ? 'text-[#806747] dark:text-[#C4A47C]'
                                : 'text-[#191916] dark:text-[#F5F3EE] group-hover:text-[#806747] dark:group-hover:text-[#C4A47C]'
                            }`}
                          >
                            {cert.title}
                          </span>
                          <span className="text-sm text-[#5E5A52] dark:text-[#B2ADA3] block mt-0.5">
                            {cert.issuer}
                          </span>
                          {cert.details && (
                            <span className="text-xs text-[#77736B] dark:text-[#B2ADA3] block mt-1">
                              {cert.details}
                            </span>
                          )}
                        </div>
                      </button>

                      <div className="flex items-center justify-between sm:justify-end gap-4 pl-8 sm:pl-0 shrink-0">
                        <span className="font-mono text-xs text-[#77736B] dark:text-[#B2ADA3]">
                          {cert.issueDate}
                        </span>
                        <button
                          type="button"
                          onClick={() => {
                            setActiveId(cert.id);
                            setModalCert(cert);
                          }}
                          className="inline-flex items-center gap-1 text-xs font-mono uppercase tracking-wider text-[#191916] dark:text-[#F5F3EE] hover:text-[#806747] dark:hover:text-[#C4A47C] underline underline-offset-4 cursor-pointer"
                          aria-label={`View full certificate for ${cert.title}`}
                        >
                          <span>View</span>
                          <Maximize2 size={12} aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ol>

            {/* Resume note on additional training badges */}
            <p className="mt-6 text-xs text-[#5E5A52] dark:text-[#B2ADA3] leading-relaxed">
              Additional training listed on resume: Oracle Java Foundation Training &amp; Assessment,
              Oracle Database Explorer, and Oracle AI for You (badges).
            </p>
          </div>

          {/* Uncropped Certificate Preview Panel (Desktop & Tablet) */}
          {activeCertificate && (
            <div className="lg:col-span-5 lg:sticky lg:top-24 lg:border-l lg:border-[#D8D2C7] dark:lg:border-[#2E2D28] lg:pl-8">
              <div className="flex items-center justify-between gap-4 mb-3">
                <span className="font-mono text-xs uppercase tracking-widest text-[#77736B] dark:text-[#B2ADA3]">
                  Document Preview
                </span>
                <button
                  type="button"
                  onClick={() => setModalCert(activeCertificate)}
                  className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-[#806747] dark:text-[#C4A47C] hover:underline underline-offset-4 cursor-pointer"
                >
                  <span>Expand Full View</span>
                  <Maximize2 size={12} aria-hidden="true" />
                </button>
              </div>

              <button
                type="button"
                onClick={() => setModalCert(activeCertificate)}
                className="block w-full bg-[#F5F3EE] dark:bg-[#191916] border border-[#D8D2C7] dark:border-[#2E2D28] cursor-zoom-in"
                aria-label={`Open full view of ${activeCertificate.title}`}
              >
                <img
                  src={encodeURI(activeCertificate.imageUrl)}
                  alt={`${activeCertificate.title} certificate issued by ${activeCertificate.issuer}`}
                  className="w-full h-auto object-contain block"
                />
              </button>

              <div className="mt-4 space-y-2">
                <h3 className="font-editorial text-xl font-medium text-[#191916] dark:text-[#F5F3EE]">
                  {activeCertificate.title}
                </h3>
                <p className="text-sm text-[#5E5A52] dark:text-[#B2ADA3]">
                  {activeCertificate.issuer} · {activeCertificate.issueDate}
                </p>
                {activeCertificate.credentialId && (
                  <p className="font-mono text-xs text-[#77736B] dark:text-[#B2ADA3] break-all">
                    {activeCertificate.credentialId}
                  </p>
                )}

                <div className="pt-2 flex flex-wrap items-center gap-5 text-xs font-mono uppercase tracking-wider">
                  <a
                    href={encodeURI(activeCertificate.imageUrl)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[#191916] dark:text-[#F5F3EE] hover:text-[#806747] dark:hover:text-[#C4A47C] underline underline-offset-4"
                  >
                    <span>Open Original File</span>
                    <ArrowUpRight size={13} aria-hidden="true" />
                  </a>

                  {activeCertificate.verifyUrl && (
                    <a
                      href={activeCertificate.verifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[#806747] dark:text-[#C4A47C] hover:underline underline-offset-4"
                    >
                      <span>Verification Portal</span>
                      <ArrowUpRight size={13} aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Accessible Full-Aspect-Ratio Certificate Modal */}
      {modalCert && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="certificate-modal-title"
          className="fixed inset-0 z-50 bg-[#191916]/85 flex items-center justify-center p-4 sm:p-8"
          onClick={() => setModalCert(null)}
        >
          <div
            className="bg-[#F5F3EE] dark:bg-[#191916] text-[#191916] dark:text-[#F5F3EE] border border-[#D8D2C7] dark:border-[#2E2D28] max-w-4xl w-full max-h-[92vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 px-5 py-4 border-b border-[#D8D2C7] dark:border-[#2E2D28]">
              <div>
                <h3 id="certificate-modal-title" className="font-editorial text-xl font-medium">
                  {modalCert.title}
                </h3>
                <p className="text-xs text-[#5E5A52] dark:text-[#B2ADA3]">
                  {modalCert.issuer} · {modalCert.issueDate}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setModalCert(null)}
                aria-label="Close certificate view"
                className="p-2 text-[#191916] dark:text-[#F5F3EE] hover:text-[#806747] dark:hover:text-[#C4A47C] transition-colors cursor-pointer"
              >
                <X size={20} aria-hidden="true" />
              </button>
            </div>

            <div className="p-4 sm:p-6 bg-[#EAE6DD] dark:bg-[#201F1B]">
              <img
                src={encodeURI(modalCert.imageUrl)}
                alt={`${modalCert.title} full certificate`}
                className="w-full h-auto max-h-[68vh] object-contain mx-auto block"
              />
            </div>

            <div className="px-5 py-4 border-t border-[#D8D2C7] dark:border-[#2E2D28] flex flex-wrap items-center justify-between gap-4 text-xs">
              <div className="space-y-1 text-[#5E5A52] dark:text-[#B2ADA3]">
                {modalCert.details && <p>{modalCert.details}</p>}
                {modalCert.credentialId && (
                  <p className="font-mono break-all">{modalCert.credentialId}</p>
                )}
              </div>

              <div className="flex items-center gap-5 font-mono uppercase tracking-wider">
                <a
                  href={encodeURI(modalCert.imageUrl)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[#191916] dark:text-[#F5F3EE] hover:text-[#806747] dark:hover:text-[#C4A47C] underline underline-offset-4"
                >
                  <span>Open File</span>
                  <ArrowUpRight size={13} aria-hidden="true" />
                </a>
                {modalCert.verifyUrl && (
                  <a
                    href={modalCert.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[#806747] dark:text-[#C4A47C] hover:underline underline-offset-4"
                  >
                    <span>Verify</span>
                    <ArrowUpRight size={13} aria-hidden="true" />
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
