import React from 'react';
import {
  ArrowRight,
  ChevronRight,
  FileText,
  Mail,
  Phone,
  RotateCcw,
  ShieldCheck,
  Truck,
} from 'lucide-react';
import { BRAND, VRKSA_POLICIES } from '../data/vrksaData';
import { useStore } from '../context/StoreContext';
import { PolicyId } from '../types';

const POLICY_ICONS: Record<PolicyId, React.ReactNode> = {
  shipping: <Truck className="w-4 h-4" />,
  refund: <RotateCcw className="w-4 h-4" />,
  privacy: <ShieldCheck className="w-4 h-4" />,
  terms: <FileText className="w-4 h-4" />,
};

export const PolicyPage: React.FC<{ id: PolicyId }> = ({ id }) => {
  const { navigate } = useStore();
  const policy = VRKSA_POLICIES.find((p) => p.id === id) || VRKSA_POLICIES[0];

  return (
    <div className="bg-[#EFE9DC]/40">
      {/* Editorial Hero Banner */}
      <section className="relative overflow-hidden min-h-[250px] sm:min-h-[320px] flex items-end md:items-center border-b border-[#244B3A]/10 bg-[#F7F4ED]">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-cover bg-center sm:bg-right opacity-90"
          style={{ backgroundImage: `url('/images/hero-about.jpg')` }}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#F7F4ED] via-[#F7F4ED]/88 to-[#F7F4ED]/45 md:bg-gradient-to-r md:from-[#F7F4ED] md:via-[#F7F4ED]/92 md:to-[#F7F4ED]/35"
        />

        <div className="relative z-10 max-w-[1600px] w-full mx-auto px-5 sm:px-10 lg:px-14 py-9 sm:py-14 space-y-2.5 sm:space-y-3">
          <div className="flex flex-wrap items-center gap-1.5 text-xs text-[#292B28]/70">
            <button onClick={() => navigate({ name: 'home' })} className="hover:text-[#244B3A] cursor-pointer">
              Home
            </button>
            <ChevronRight className="w-3.5 h-3.5 text-[#B69A65]" />
            <span className="text-[#292B28]/60">Store Policies</span>
            <ChevronRight className="w-3.5 h-3.5 text-[#B69A65]" />
            <span className="font-semibold text-[#244B3A]">{policy.title}</span>
          </div>

          <span className="eyebrow-script block">{policy.eyebrow}</span>
          <h1 className="font-serif text-3xl sm:text-5xl font-medium text-[#292B28] leading-[1.08]">
            {policy.title}
          </h1>
          <p className="text-sm sm:text-base text-[#292B28]/78 max-w-2xl leading-relaxed">
            {policy.subtitle}
          </p>
          <p className="inline-flex items-center gap-2 text-[11px] sm:text-xs font-semibold text-[#244B3A] bg-[#244B3A]/8 px-3.5 py-1.5 rounded-full">
            {POLICY_ICONS[policy.id]}
            <span>{policy.effectiveNote}</span>
          </p>
        </div>
      </section>

      {/* Main Content Area */}
      <section className="max-w-[1600px] mx-auto px-4 sm:px-10 lg:px-14 py-8 sm:py-12 lg:py-14">
        {/* Mobile Horizontal Policy Switcher */}
        <div className="lg:hidden flex items-center gap-2 overflow-x-auto pb-4 mb-4 scrollbar-none">
          {VRKSA_POLICIES.map((item) => {
            const active = item.id === policy.id;
            return (
              <button
                key={item.id}
                onClick={() => navigate({ name: 'policy', id: item.id })}
                className={`shrink-0 inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-semibold border transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#244B3A] text-[#F7F4ED] border-[#244B3A]'
                    : 'bg-[#F7F4ED] text-[#292B28] border-[#244B3A]/15 hover:border-[#244B3A]/40'
                }`}
              >
                {POLICY_ICONS[item.id]}
                <span>{item.title}</span>
              </button>
            );
          })}
        </div>

        <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Desktop Sticky Sidebar */}
          <aside className="hidden lg:block lg:col-span-4 sticky top-28 space-y-5">
            <div className="bg-[#F7F4ED] rounded-2xl p-6 border border-[#244B3A]/12 shadow-xs space-y-3">
              <p className="text-[11px] uppercase tracking-[0.16em] font-bold text-[#B69A65]">
                VRKSA Policies
              </p>
              <nav className="space-y-2">
                {VRKSA_POLICIES.map((item) => {
                  const active = item.id === policy.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => navigate({ name: 'policy', id: item.id })}
                      className={`w-full flex items-center justify-between gap-3 px-4 py-3.5 rounded-xl text-left text-sm font-medium transition-all cursor-pointer ${
                        active
                          ? 'bg-[#244B3A] text-[#F7F4ED] shadow-xs'
                          : 'bg-white/75 text-[#292B28] hover:bg-[#EFE9DC] border border-[#244B3A]/10'
                      }`}
                    >
                      <span className="inline-flex items-center gap-2.5">
                        <span className={active ? 'text-[#D4BF92]' : 'text-[#244B3A]'}>
                          {POLICY_ICONS[item.id]}
                        </span>
                        <span>{item.title}</span>
                      </span>
                      <ChevronRight className={`w-4 h-4 shrink-0 ${active ? 'text-[#D4BF92]' : 'text-[#B69A65]'}`} />
                    </button>
                  );
                })}
              </nav>
            </div>

            {/* Direct Care Card */}
            <div className="bg-[#244B3A] text-[#F7F4ED] rounded-2xl p-6 space-y-4">
              <span className="eyebrow-script !text-[#D4BF92] !text-2xl">Need Assistance?</span>
              <h2 className="font-serif text-2xl font-medium leading-snug">
                Talk to Our Skincare &amp; Order Care Team
              </h2>
              <p className="text-xs text-[#F7F4ED]/80 leading-relaxed">
                Questions about delivery tracking, returns, or ingredients? Reach us directly Monday–Saturday, 10 AM – 7 PM IST.
              </p>
              <div className="space-y-2.5 pt-1 text-xs">
                <a
                  href={`mailto:${BRAND.email}`}
                  className="flex items-center gap-2.5 text-[#F7F4ED] hover:text-[#D4BF92] transition-colors"
                >
                  <Mail className="w-4 h-4 text-[#B69A65]" />
                  <span>{BRAND.email}</span>
                </a>
                <a
                  href="tel:+918651413100"
                  className="flex items-center gap-2.5 text-[#F7F4ED] hover:text-[#D4BF92] transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#B69A65]" />
                  <span>{BRAND.phone}</span>
                </a>
              </div>
              <button
                onClick={() => navigate({ name: 'contact' })}
                className="w-full mt-2 py-2.5 rounded-full bg-[#F7F4ED] text-[#244B3A] hover:bg-[#D4BF92] hover:text-[#292B28] text-xs font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <span>Open Contact Form</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </aside>

          {/* Policy Clauses Column */}
          <div className="lg:col-span-8 space-y-4 sm:space-y-5">
            {policy.sections.map((section) => (
              <article
                key={section.heading}
                className="bg-[#F7F4ED] rounded-2xl p-5 sm:p-7 border border-[#244B3A]/12 shadow-xs space-y-3"
              >
                <h2 className="font-serif text-xl sm:text-2xl font-semibold text-[#244B3A]">
                  {section.heading}
                </h2>
                <div className="space-y-2.5 text-sm sm:text-[15px] text-[#292B28]/82 leading-relaxed">
                  {section.paragraphs.map((para, idx) => (
                    <p key={idx}>{para}</p>
                  ))}
                </div>
                {section.bullets && section.bullets.length > 0 && (
                  <ul className="space-y-2 pt-1 text-sm text-[#292B28]/80 leading-relaxed">
                    {section.bullets.map((bullet, bIdx) => (
                      <li key={bIdx} className="flex items-start gap-2.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#B69A65] mt-2 shrink-0" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </article>
            ))}

            {/* Bottom Support & Shop Strip */}
            <div className="bg-[#244B3A] text-[#F7F4ED] rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
              <div className="space-y-1">
                <p className="text-[11px] uppercase tracking-[0.18em] text-[#D4BF92] font-semibold">
                  VRKSA Customer Care
                </p>
                <h3 className="font-serif text-2xl font-medium">
                  Still have questions about {policy.title}?
                </h3>
                <p className="text-xs sm:text-sm text-[#F7F4ED]/80">
                  Write to <a href={`mailto:${BRAND.email}`} className="underline text-[#D4BF92]">{BRAND.email}</a> or browse our formulations.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <button
                  onClick={() => navigate({ name: 'contact' })}
                  className="px-5 py-2.5 rounded-full bg-white/12 hover:bg-white/20 text-white text-xs font-semibold transition-colors cursor-pointer"
                >
                  Contact Support
                </button>
                <button
                  onClick={() => navigate({ name: 'shop' })}
                  className="px-5 py-2.5 rounded-full bg-[#F7F4ED] text-[#244B3A] hover:bg-[#D4BF92] hover:text-[#292B28] text-xs font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <span>Shop VRKSA</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
