import type { Metadata } from 'next';
import Link from 'next/link';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { PHOTOS } from '@/data/academy';
import { faArrowLeft, faCircleInfo } from '@/lib/icons';
import { RevealBlock } from '@/components/MotionPrimitives';

export const metadata: Metadata = {
  title: 'Photo Credits',
  description:
    'Wikimedia Commons stand-in photography credits and replacement notes for Lets Pickleball India.',
  alternates: { canonical: '/credits' },
  robots: { index: false, follow: true },
};

export default function CreditsPage() {
  const entries = Object.values(PHOTOS).filter(
    (entry) => !('isRealPhoto' in entry && entry.isRealPhoto),
  );

  return (
    <>
      <section className="bg-[#faf3e6] pt-28 pb-16 dark:bg-[#181511] sm:pt-32 sm:pb-20">
        <div className="lpi-container">
          <RevealBlock>
            <p className="inline-flex items-center gap-2 text-[15.5px] font-semibold uppercase tracking-[0.14em] text-[#2d5634] dark:text-[#a8e28c]">
              <FontAwesomeIcon icon={faCircleInfo} className="text-[13px]" />
              <span>Image Attribution</span>
            </p>
            <h1 className="font-editorial mt-4 text-[clamp(40.5px,5.3vw,65px)] font-medium leading-[1.05] text-[#111b16] dark:text-[#eef4ee]">
              Stand-in photo credits
            </h1>
            <p className="mt-4 max-w-[60ch] text-[21.5px] leading-[1.6] text-[#4e5b54] dark:text-[#c2d0c7]">
              The images listed below are licensed stand-in photographs from Wikimedia Commons.
              Replace each file with real photography from R&amp;K Thakur Complex and academy
              events as new shoots become available.
            </p>
            <div className="mt-5 max-w-[64ch] rounded-[14px] border border-[#2d5634]/20 bg-white/80 px-5 py-3.5 text-[18px] leading-[1.55] text-[#35443c] dark:border-[#d0f2bb]/18 dark:bg-[#102019] dark:text-[#c2d0c7]">
              <strong className="font-semibold text-[#111b16] dark:text-[#eef4ee]">
                Owned &amp; partner assets:
              </strong>{' '}
              The home aerial hero, Pick-A-Net covered court photographs, head coach portraits, and
              Yoiden studio product photography are owned or partner-supplied assets and are not
              Wikimedia Commons stand-ins.
            </div>
            <div className="mt-7">
              <Link href="/" className="lpi-pill-forest">
                <FontAwesomeIcon icon={faArrowLeft} className="text-[14px]" />
                <span>Back to home</span>
              </Link>
            </div>
          </RevealBlock>
        </div>
      </section>

      <section className="bg-white py-16 dark:bg-[#0b1611] sm:py-20">
        <div className="lpi-container">
          <RevealBlock>
            <div className="w-full max-w-full overflow-x-auto rounded-[18px] border border-[#111b16]/12 bg-white dark:border-white/12 dark:bg-[#102019]">
              <table className="w-full min-w-[680px] border-collapse text-left text-[19px]">
                <thead>
                  <tr className="border-b border-[#111b16]/12 bg-[#f3f8f3] text-[16px] font-semibold uppercase tracking-[0.08em] text-[#111b16] dark:border-white/12 dark:bg-[#162a20] dark:text-[#eef4ee]">
                    <th className="px-5 py-3.5">Slot ID</th>
                    <th className="px-5 py-3.5">Photographer</th>
                    <th className="px-5 py-3.5">Licence</th>
                    <th className="px-5 py-3.5">Replace with</th>
                  </tr>
                </thead>
                <tbody>
                  {entries.map((entry) => (
                    <tr key={entry.id} className="border-b border-[#111b16]/8 last:border-b-0 dark:border-white/10">
                      <td className="px-5 py-4 text-[16.5px] font-medium text-[#2d5634] dark:text-[#a8e28c]">
                        <a
                          href={entry.commonsPage}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="underline underline-offset-4"
                        >
                          {entry.id}
                        </a>
                      </td>
                      <td className="px-5 py-4 font-medium text-[#111b16] dark:text-[#eef4ee]">{entry.creditBy}</td>
                      <td className="px-5 py-4">
                        <a
                          href={entry.licenceUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[#2d5634] hover:underline underline-offset-4 dark:text-[#a8e28c]"
                        >
                          {entry.licence}
                        </a>
                      </td>
                      <td className="px-5 py-4 text-[#4e5b54] dark:text-[#c2d0c7]">{entry.replaceNote}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </RevealBlock>
        </div>
      </section>
    </>
  );
}
