"use client";

import { useState } from "react";
import { ExternalLink, Check, Copy, ShieldCheck } from "lucide-react";
import { portfolioData, Certification } from "@/data/portfolio";

export default function Certifications() {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = (id: string, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    navigator.clipboard.writeText(id);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <section id="certifications" className="space-y-4">
      <div className="border-b border-neutral-200/50 pb-2.5 dark:border-neutral-800/50 flex items-center justify-between">
        <h2 className="font-serif italic font-normal text-2xl md:text-3xl text-black dark:text-neutral-50 tracking-tight flex items-center gap-2">
          Certifications<span className="text-amber-500">.</span>
        </h2>
        <span className="text-xs font-mono font-semibold px-2.5 py-1 rounded-full bg-amber-500/10 text-amber-900 dark:text-amber-300 border border-amber-500/20">
          {portfolioData.certifications.length} Verified
        </span>
      </div>

      <div className="space-y-3.5">
        {portfolioData.certifications.map((cert: Certification, idx: number) => (
          <div
            key={idx}
            className="p-5 rounded-2xl glass-card hover:scale-[1.01] hover:border-amber-500/50 dark:hover:border-amber-500/40 dark:hover:shadow-[0_0_20px_-5px_rgba(245,158,11,0.15)] transition-all duration-300 flex flex-col sm:flex-row sm:items-center justify-between gap-4 group"
          >
            {/* Left: Icon & Details */}
            <div className="flex items-start gap-4 flex-1 min-w-0">
              {/* Microsoft Brand Icon */}
              <div className="h-12 w-12 shrink-0 rounded-xl bg-neutral-100 dark:bg-neutral-900/90 border border-neutral-200/80 dark:border-neutral-800 p-2.5 flex items-center justify-center shadow-xs dark:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)]">
                <svg className="h-full w-full" viewBox="0 0 23 23" fill="none">
                  <path fill="#f35325" d="M1 1h10v10H1z" />
                  <path fill="#81bc06" d="M12 1h10v10H12z" />
                  <path fill="#05a6f0" d="M1 12h10v10H1z" />
                  <path fill="#ffba08" d="M12 12h10v10H12z" />
                </svg>
              </div>

              {/* Text Information */}
              <div className="space-y-1.5 flex-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-base font-bold text-black dark:text-neutral-50 leading-snug group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors">
                    {cert.title}
                  </h3>
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-500/10 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-400 border border-emerald-500/20 dark:border-emerald-500/30">
                    <ShieldCheck className="h-3 w-3" />
                    Verified
                  </span>
                </div>

                <p className="text-xs sm:text-sm text-black dark:text-neutral-400 font-medium">
                  Issued by <span className="font-semibold text-black dark:text-neutral-100">{cert.issuer}</span>
                </p>

                {/* Skills tags */}
                {cert.skills && cert.skills.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {cert.skills.map((skill) => (
                      <span
                        key={skill}
                        className="inline-flex items-center rounded-md px-2 py-0.5 text-[11px] font-mono font-medium bg-neutral-100 text-black border border-neutral-200/80 dark:bg-neutral-800/80 dark:text-neutral-300 dark:border-neutral-700/60 dark:hover:bg-neutral-700/80 dark:hover:text-neutral-100 dark:hover:border-neutral-600 transition-colors"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                )}

                {/* Credential ID pill */}
                {cert.credentialId && (
                  <div className="pt-1 flex items-center gap-2">
                    <button
                      onClick={(e) => handleCopy(cert.credentialId!, e)}
                      type="button"
                      className="inline-flex items-center gap-1.5 text-[11px] font-mono text-neutral-600 dark:text-neutral-400 hover:text-amber-600 dark:hover:text-amber-400 transition-colors cursor-pointer"
                      title="Click to copy Credential ID"
                    >
                      <span>ID: {cert.credentialId}</span>
                      {copiedId === cert.credentialId ? (
                        <Check className="h-3 w-3 text-emerald-500 dark:text-emerald-400" />
                      ) : (
                        <Copy className="h-3 w-3 opacity-60 hover:opacity-100 dark:opacity-50 dark:hover:opacity-100" />
                      )}
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Right: Verify Credential Button */}
            <div className="sm:self-center shrink-0 pt-2 sm:pt-0">
              <a
                href={cert.credentialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-neutral-200 bg-white px-4 py-2 text-xs font-semibold text-black hover:bg-neutral-50 dark:border-neutral-700/80 dark:bg-neutral-900/90 dark:text-neutral-200 dark:hover:bg-neutral-800 dark:hover:border-neutral-600 dark:hover:text-white dark:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)] transition-all duration-200 shadow-2xs hover:scale-[1.02] cursor-pointer"
              >
                <span>Verify Credential</span>
                <ExternalLink className="h-3.5 w-3.5 text-neutral-500 group-hover:text-amber-500 dark:text-neutral-400 dark:group-hover:text-amber-400 transition-colors" />
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
