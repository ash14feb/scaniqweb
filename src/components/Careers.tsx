import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, X, Mail, Copy, Check } from 'lucide-react';
import { CAREERS_EMAIL, buildWhatsAppUrl } from '../lib/constants';

interface JobOpening {
  id: string;
  title: string;
  location: string;
  type: string;
  department: string;
}

const jobs: JobOpening[] = [
  {
    id: 'ESE-001',
    title: 'Embedded Systems Engineer',
    location: 'Bangalore, India',
    type: 'Full-time',
    department: 'Hardware Engineering',
  },
  {
    id: 'FSE-002',
    title: 'Field Service Engineer',
    location: 'Bangalore, India',
    type: 'Full-time',
    department: 'Operations & Support',
  },
  {
    id: 'SE-003',
    title: 'Sales Executive',
    location: 'Remote / Hybrid',
    type: 'Full-time',
    department: 'Growth & Partnerships',
  },
  {
    id: 'SD-004',
    title: 'Software Developer',
    location: 'Bangalore, India',
    type: 'Full-time',
    department: 'POS & Cloud Platform',
  },
];

export default function Careers() {
  const [selectedJob, setSelectedJob] = useState<JobOpening | null>(null);
  const [copiedCode, setCopiedCode] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedJob(null);
    };
    if (selectedJob) {
      window.addEventListener('keydown', onKeyDown);
      document.body.style.overflow = 'hidden';
      setCopiedCode(false);
    }
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [selectedJob]);

  const handleCopySubject = async (job: JobOpening) => {
    const subject = `Application for ${job.title} (${job.id})`;
    try {
      await navigator.clipboard.writeText(subject);
      setCopiedCode(true);
      window.setTimeout(() => setCopiedCode(false), 2000);
    } catch {
      setCopiedCode(false);
    }
  };

  return (
    <section
      id="careers"
      aria-labelledby="careers-heading"
      className="py-20 md:py-28 bg-white"
    >
      <div className="max-w-[1280px] mx-auto px-6 md:px-10">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
          <div className="max-w-[580px]">
            <p className="text-sm font-medium text-[#0284C7] mb-3">
              Careers at SCANEX
            </p>
            <h2
              id="careers-heading"
              className="font-display text-3xl md:text-[42px] font-semibold leading-[1.12] tracking-[-0.025em] text-[#0F172A] mb-3"
            >
              Join Our Team
            </h2>
            <p className="text-base text-[#475569]">
              Build next-generation cashless hardware and software for India’s fastest-growing family entertainment centers.
            </p>
          </div>
          <a
            href={`mailto:${CAREERS_EMAIL}?subject=${encodeURIComponent('General Application – SCANEX Cashless Systems')}`}
            className="inline-flex items-center justify-center px-5 py-2.5 rounded-lg border border-slate-300 text-sm font-medium text-[#0F172A] hover:bg-slate-50 transition-colors self-start md:self-auto whitespace-nowrap shrink-0"
          >
            Send General Resume
          </a>
        </div>

        {/* Clean Hairline Job Board */}
        <div className="border-t border-slate-200">
          {jobs.map((job) => (
            <button
              key={job.id}
              type="button"
              onClick={() => setSelectedJob(job)}
              className="w-full py-6 md:py-7 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 text-left group hover:bg-[#F8FAFC] px-3 -mx-3 rounded-lg transition-colors cursor-pointer"
            >
              <div>
                <h3 className="font-display text-xl font-semibold text-[#0F172A] group-hover:text-[#0284C7] transition-colors">
                  {job.title}
                </h3>
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-[#475569] mt-1.5">
                  <span>{job.department}</span>
                  <span aria-hidden="true" className="text-slate-300">·</span>
                  <span>{job.location}</span>
                  <span aria-hidden="true" className="text-slate-300">·</span>
                  <span>{job.type}</span>
                  <span aria-hidden="true" className="text-slate-300">·</span>
                  <span className="font-mono tabular-nums text-xs font-medium text-[#0F172A]">
                    {job.id}
                  </span>
                </div>
              </div>

              <span className="inline-flex items-center gap-2 text-sm font-semibold text-[#0F172A] group-hover:text-[#0284C7] transition-colors whitespace-nowrap shrink-0">
                Apply Now
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Application Modal */}
      <AnimatePresence>
        {selectedJob && (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="job-modal-title"
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm"
            onClick={() => setSelectedJob(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.97, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 12 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full max-w-lg rounded-2xl bg-white border border-slate-200 p-7 md:p-8 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                aria-label="Close application instructions"
                onClick={() => setSelectedJob(null)}
                className="absolute top-4 right-4 inline-flex items-center justify-center w-9 h-9 rounded-lg bg-slate-100 text-[#0F172A] hover:bg-slate-200 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="text-xs font-medium text-[#0284C7] mb-2">
                {selectedJob.department} · {selectedJob.location}
              </div>
              <h3
                id="job-modal-title"
                className="font-display text-2xl font-semibold text-[#0F172A] mb-2"
              >
                Apply for {selectedJob.title}
              </h3>
              <p className="text-sm text-[#475569] mb-6">
                Job Code:{' '}
                <span className="font-mono tabular-nums font-semibold text-[#0F172A]">
                  {selectedJob.id}
                </span>
              </p>

              <div className="rounded-xl bg-[#F5F7FA] border border-slate-200 p-5 mb-4">
                <div className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-[#0284C7] shrink-0 mt-0.5" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-[#0F172A] mb-1">
                      Email Your Resume
                    </p>
                    <p className="text-sm text-[#475569] leading-relaxed">
                      Share your resume to{' '}
                      <a
                        href={`mailto:${CAREERS_EMAIL}?subject=${encodeURIComponent(`Application for ${selectedJob.title} (${selectedJob.id})`)}`}
                        className="text-[#0284C7] font-medium hover:underline break-all"
                      >
                        {CAREERS_EMAIL}
                      </a>{' '}
                      with Job Code{' '}
                      <strong className="font-mono text-[#0F172A]">{selectedJob.id}</strong>{' '}
                      in the subject line.
                    </p>
                    <button
                      type="button"
                      onClick={() => handleCopySubject(selectedJob)}
                      className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-[#334155] hover:text-[#0284C7] transition-colors cursor-pointer"
                    >
                      {copiedCode ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-600" />
                          Subject line copied
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          Copy subject line
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 mt-6">
                <a
                  href={`mailto:${CAREERS_EMAIL}?subject=${encodeURIComponent(`Application for ${selectedJob.title} (${selectedJob.id})`)}`}
                  className="flex-1 inline-flex items-center justify-center gap-2 py-3 px-5 rounded-lg bg-[#0F172A] text-white text-sm font-semibold hover:bg-[#0284C7] transition-colors"
                >
                  Open Email App
                </a>
                <a
                  href={buildWhatsAppUrl(
                    `Hello SCANEX HR, I am applying for the ${selectedJob.title} position (Job Code: ${selectedJob.id}).`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 py-3 px-5 rounded-lg bg-[#25D366] text-[#052E16] text-sm font-semibold hover:bg-[#22c35e] transition-colors"
                >
                  Message on WhatsApp
                </a>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
