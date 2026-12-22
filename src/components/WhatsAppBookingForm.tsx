'use client';

import { useEffect, useId, useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faChevronDown, faLocationDot, faWhatsapp } from '@/lib/icons';
import { AGE_GROUPS, COURTS, INQUIRY_TYPES, PREFERRED_SLOTS } from '@/data/academy';
import { buildWhatsAppRedirectUrl } from '@/lib/whatsapp';
import { LPI_EASE } from './MotionPrimitives';

interface WhatsAppBookingFormProps {
  initialInquiryType?: string;
  initialCourtId?: string;
  initialNote?: string;
  buttonLabel?: string;
}

interface FieldErrors {
  name?: string;
  whatsapp?: string;
}

export function WhatsAppBookingForm({
  initialInquiryType = INQUIRY_TYPES[0],
  initialCourtId = COURTS[0].id,
  initialNote = '',
  buttonLabel = 'Send inquiry on WhatsApp',
}: WhatsAppBookingFormProps) {
  const uid = useId();
  const [name, setName] = useState('');
  const [ageGroup, setAgeGroup] = useState(AGE_GROUPS[2]);
  const [whatsapp, setWhatsapp] = useState('');
  const [inquiryType, setInquiryType] = useState(initialInquiryType);
  const [courtId, setCourtId] = useState(initialCourtId);
  const [preferredSlot, setPreferredSlot] = useState(PREFERRED_SLOTS[2]);
  const [note, setNote] = useState(initialNote);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [lastUrl, setLastUrl] = useState('');

  useEffect(() => {
    setInquiryType(initialInquiryType);
  }, [initialInquiryType]);

  useEffect(() => {
    setCourtId(initialCourtId);
  }, [initialCourtId]);

  useEffect(() => {
    setNote(initialNote);
  }, [initialNote]);

  const selectedCourtLabel =
    courtId === 'either'
      ? 'Either Kandivali East Branch (Need coach recommendation)'
      : COURTS.find((c) => c.id === courtId)?.shortLabel ?? COURTS[0].shortLabel;

  const validate = (): FieldErrors => {
    const next: FieldErrors = {};
    if (name.trim().length < 2) {
      next.name = 'Write your full name.';
    }
    const digits = whatsapp.replace(/\D/g, '');
    if (digits.length < 10) {
      next.whatsapp = 'Write a valid 10-digit WhatsApp number.';
    }
    return next;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      const firstId = nextErrors.name ? `${uid}-name` : `${uid}-whatsapp`;
      document.getElementById(firstId)?.focus();
      return;
    }

    const trimmedNote = note.trim();
    const urlMatch = trimmedNote.match(/(https:\/\/[^\s]+)/);
    const previewUrl = urlMatch?.[1]?.replace(/[.,;!?]+$/, '');
    const remainingNote = previewUrl
      ? trimmedNote.replace(previewUrl, '').replace(/\n{3,}/g, '\n\n').trim()
      : trimmedNote;

    const lines = [
      ...(previewUrl ? [previewUrl, ''] : []),
      'Hello Sameer, I have an inquiry for Lets Pickleball India:',
      `Name: ${name.trim()}`,
      `Age Group: ${ageGroup}`,
      `Player WhatsApp: ${whatsapp.trim()}`,
      `Inquiry Regarding: ${inquiryType}`,
      `Selected Court: ${selectedCourtLabel}`,
      `Preferred Window: ${preferredSlot}`,
    ];
    if (remainingNote) {
      lines.push(`Notes: ${remainingNote}`);
    }

    const waUrl = buildWhatsAppRedirectUrl('sameer', lines.join('\n'));
    setLastUrl(waUrl);
    window.location.assign(waUrl);
  };

  return (
    <form onSubmit={handleSubmit} noValidate>
      <div className="lpi-field-grid">
        <div className="lpi-field">
          <label htmlFor={`${uid}-name`}>Full name</label>
          <input
            id={`${uid}-name`}
            name="name"
            type="text"
            autoComplete="name"
            required
            value={name}
            onChange={(ev) => {
              setName(ev.target.value);
              if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
            }}
            aria-invalid={errors.name ? 'true' : undefined}
            aria-describedby={errors.name ? `${uid}-name-err` : undefined}
            placeholder="Player full name"
          />
          <AnimatePresence initial={false}>
            {errors.name ? (
              <motion.p
                key="name-err"
                id={`${uid}-name-err`}
                className="lpi-err"
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.18, ease: LPI_EASE }}
              >
                {errors.name}
              </motion.p>
            ) : null}
          </AnimatePresence>
        </div>

        <div className="lpi-field">
          <label htmlFor={`${uid}-age`}>Age group</label>
          <div className="relative">
            <select
              id={`${uid}-age`}
              name="ageGroup"
              value={ageGroup}
              onChange={(ev) => setAgeGroup(ev.target.value)}
              className="appearance-none pr-10"
            >
              {AGE_GROUPS.map((group) => (
                <option key={group} value={group}>
                  {group}
                </option>
              ))}
            </select>
            <FontAwesomeIcon
              icon={faChevronDown}
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 right-3.5 -translate-y-1/2 text-[15.5px] text-[#55615b] dark:text-[#b4c7bc]"
            />
          </div>
        </div>

        <div className="lpi-field">
          <label htmlFor={`${uid}-whatsapp`}>WhatsApp number</label>
          <input
            id={`${uid}-whatsapp`}
            name="whatsapp"
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            required
            value={whatsapp}
            onChange={(ev) => {
              setWhatsapp(ev.target.value);
              if (errors.whatsapp) setErrors((prev) => ({ ...prev, whatsapp: undefined }));
            }}
            aria-invalid={errors.whatsapp ? 'true' : undefined}
            aria-describedby={errors.whatsapp ? `${uid}-whatsapp-err` : undefined}
            placeholder="10-digit WhatsApp number"
          />
          <AnimatePresence initial={false}>
            {errors.whatsapp ? (
              <motion.p
                key="whatsapp-err"
                id={`${uid}-whatsapp-err`}
                className="lpi-err"
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.18, ease: LPI_EASE }}
              >
                {errors.whatsapp}
              </motion.p>
            ) : null}
          </AnimatePresence>
        </div>

        <div className="lpi-field">
          <label htmlFor={`${uid}-inquiry`}>Inquiry regarding</label>
          <div className="relative">
            <select
              id={`${uid}-inquiry`}
              name="inquiryType"
              value={inquiryType}
              onChange={(ev) => setInquiryType(ev.target.value)}
              className="appearance-none pr-10"
            >
              {INQUIRY_TYPES.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
            <FontAwesomeIcon
              icon={faChevronDown}
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 right-3.5 -translate-y-1/2 text-[15.5px] text-[#55615b] dark:text-[#b4c7bc]"
            />
          </div>
        </div>

        <div className="lpi-field lpi-field--full">
          <span className="text-[18px] font-medium text-[#111b16] dark:text-[#e6efe8]">Choose court branch</span>
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2" role="radiogroup" aria-label="Choose court branch">
            {COURTS.map((court) => {
              const selected = courtId === court.id;
              return (
                <motion.button
                  key={court.id}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  whileTap={{ scale: 0.98 }}
                  transition={{ duration: 0.14, ease: LPI_EASE }}
                  className="lpi-court-opt"
                  onClick={() => setCourtId(court.id)}
                >
                  <span className="inline-flex items-center gap-1.5 text-[19px] font-semibold">
                    <FontAwesomeIcon
                      icon={faLocationDot}
                      aria-hidden="true"
                      className={`text-[16.5px] ${selected ? 'text-[#d0f2bb] dark:text-[#173626]' : 'text-[#2d5634] dark:text-[#a8e28c]'}`}
                    />
                    <span>{court.name}</span>
                  </span>
                  <small>{court.badge} &middot; Kandivali East</small>
                </motion.button>
              );
            })}
          </div>
          <label htmlFor={`${uid}-court`} className="sr-only">
            Court branch dropdown
          </label>
          <div className="relative mt-1">
            <select
              id={`${uid}-court`}
              name="courtId"
              value={courtId}
              onChange={(ev) => setCourtId(ev.target.value)}
              className="appearance-none pr-10"
            >
              {COURTS.map((court) => (
                <option key={court.id} value={court.id}>
                  {court.shortLabel}
                </option>
              ))}
              <option value="either">Either Kandivali East branch (Recommend for me)</option>
            </select>
            <FontAwesomeIcon
              icon={faChevronDown}
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 right-3.5 -translate-y-1/2 text-[15.5px] text-[#55615b] dark:text-[#b4c7bc]"
            />
          </div>
        </div>

        <div className="lpi-field lpi-field--full">
          <label htmlFor={`${uid}-slot`}>Preferred session window</label>
          <div className="relative">
            <select
              id={`${uid}-slot`}
              name="preferredSlot"
              value={preferredSlot}
              onChange={(ev) => setPreferredSlot(ev.target.value)}
              className="appearance-none pr-10"
            >
              {PREFERRED_SLOTS.map((slot) => (
                <option key={slot} value={slot}>
                  {slot}
                </option>
              ))}
            </select>
            <FontAwesomeIcon
              icon={faChevronDown}
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 right-3.5 -translate-y-1/2 text-[15.5px] text-[#55615b] dark:text-[#b4c7bc]"
            />
          </div>
        </div>

        <div className="lpi-field lpi-field--full">
          <label htmlFor={`${uid}-note`}>Skill level, players, or notes</label>
          <textarea
            id={`${uid}-note`}
            name="note"
            value={note}
            onChange={(ev) => setNote(ev.target.value)}
            placeholder="Share your skill level, preferred day, number of players, or paddle inquiry."
          />
        </div>
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-3">
        <motion.button
          type="submit"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          transition={{ duration: 0.16, ease: LPI_EASE }}
          className="lpi-pill-forest w-full transition-[background-color,border-color,color] sm:w-auto"
        >
          <FontAwesomeIcon icon={faWhatsapp} aria-hidden="true" className="text-[18px]" />
          <span>{buttonLabel}</span>
        </motion.button>
      </div>

      <p className="mt-3 text-[18px] text-[#55615b] dark:text-[#b4c7bc]">
        Redirects directly to Coach Sameer Shinde on WhatsApp with every filled detail. No email
        step.
      </p>

      <p className="mt-2 min-h-[1.5em] text-[18px] font-medium text-[#111b16] dark:text-[#eef4ee]" role="status">
        <AnimatePresence>
          {lastUrl ? (
            <motion.span
              key="wa-ready"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 4 }}
              transition={{ duration: 0.22, ease: LPI_EASE }}
              className="inline-flex flex-wrap items-center gap-x-1.5 gap-y-1"
            >
              <span>WhatsApp message ready.</span>
              <a
                href={lastUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[#2d5634] underline underline-offset-4 dark:text-[#a8e28c]"
              >
                <FontAwesomeIcon icon={faWhatsapp} aria-hidden="true" className="text-[16px]" />
                <span>Open WhatsApp chat now</span>
              </a>
            </motion.span>
          ) : null}
        </AnimatePresence>
      </p>
    </form>
  );
}
