import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faChevronDown, faCircleInfo } from '@/lib/icons';
import { RevealBlock } from './MotionPrimitives';
import type { FaqItem } from '@/data/seo';

interface FaqSectionProps {
  eyebrow?: string;
  headingTop: string;
  headingAccent: string;
  items: readonly FaqItem[];
  surface?: 'white' | 'sage' | 'cream';
  id?: string;
}

/**
 * Semantic <details>/<summary> FAQ block.
 * Every question and answer is shipped in raw static HTML (no JS required for AI/Google crawlers)
 * and matches the page's FAQPage JSON-LD 1:1.
 */
export function FaqSection({
  eyebrow = 'Common Questions',
  headingTop,
  headingAccent,
  items,
  surface = 'sage',
  id = 'faq',
}: FaqSectionProps) {
  const bgClass =
    surface === 'white'
      ? 'bg-white dark:bg-[#0b1611]'
      : surface === 'cream'
        ? 'bg-[#faf3e6] dark:bg-[#181511]'
        : 'bg-[#f3f8f3] dark:bg-[#102019]';
  const cardClass =
    surface === 'white'
      ? 'bg-[#f3f8f3] dark:bg-[#12261d]'
      : 'bg-white dark:bg-[#13261d]';

  return (
    <section id={id} className={`${bgClass} py-20 sm:py-24`}>
      <div className="lpi-container">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          <RevealBlock className="lg:col-span-4">
            <p className="inline-flex items-center gap-2 text-[15.5px] font-semibold uppercase tracking-[0.14em] text-[#2d5634] dark:text-[#a8e28c]">
              <FontAwesomeIcon icon={faCircleInfo} className="text-[13px]" />
              <span>{eyebrow}</span>
            </p>
            <h2 className="font-editorial mt-3 text-[clamp(36px,4.2vw,52px)] font-medium leading-[1.06] text-[#111b16] dark:text-[#eef4ee]">
              {headingTop}
              <span className="block pl-0 text-[#56635c] dark:text-[#9cb1a5] sm:pl-6">{headingAccent}</span>
            </h2>
            <p className="mt-4 text-[19.5px] leading-[1.6] text-[#4e5b54] dark:text-[#c2d0c7]">
              Straight answers on Kandivali East court locations, AIPA coaching batches, monsoon
              play, and booking on WhatsApp.
            </p>
          </RevealBlock>

          <RevealBlock delay={0.08} className="space-y-3.5 lg:col-span-8">
            {items.map((item, idx) => (
              <details
                key={item.question}
                open={idx === 0}
                className={`group rounded-[18px] ${cardClass} border border-[#111b16]/10 px-6 py-5 transition-colors dark:border-white/10`}
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left text-[20px] font-semibold leading-[1.35] text-[#111b16] dark:text-[#eef4ee] [&::-webkit-details-marker]:hidden">
                  <span>{item.question}</span>
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#ecfbe8] text-[#2d5634] transition-transform duration-200 group-open:rotate-180 dark:bg-[#1e3d2d] dark:text-[#d0f2bb]">
                    <FontAwesomeIcon icon={faChevronDown} aria-hidden="true" className="text-[14px]" />
                  </span>
                </summary>
                <p className="mt-3.5 border-t border-[#111b16]/8 pt-3.5 text-[19.5px] leading-[1.65] text-[#4e5b54] dark:border-white/10 dark:text-[#c2d0c7]">
                  {item.answer}
                </p>
              </details>
            ))}
          </RevealBlock>
        </div>
      </div>
    </section>
  );
}
