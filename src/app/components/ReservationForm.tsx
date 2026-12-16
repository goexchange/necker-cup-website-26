import { useLayoutEffect, useState } from 'react';
import { Check, X } from 'lucide-react';
import { EARLY_BIRD_2027, earlyBirdAvailable, formatPackagePrice, getPackageById, getPromoCodeFromUrl, isPackageSoldOut, packages, type EventPackage } from '@/app/data/packages';

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL ?? 'https://abhxvgpnwbnfjjdmzqdn.supabase.co';
const SUPABASE_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY ?? 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFiaHh2Z3Bud2JuZmpqZG16cWRuIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NDgwMjQ2NzcsImV4cCI6MjA2MzYwMDY3N30.qDaQbwmpFJKQwn30gVLZChUd6j_TVLn790XGMTrJG_A';
const MOSKITO_PROMO_CODE = 'MOSKITO10';
const MOSKITO_PROMO_PACKAGE_ID = 'spectator_moskito';
const MOSKITO_PROMO_DISCOUNT = 0.1;

function getPackagePrice(pkg: EventPackage, code: string): number {
  const rate = pkg.nextYearPrice ?? pkg.price;
  if (earlyBirdAvailable(code)) return pkg.earlyBird2027 ?? rate;
  return code === MOSKITO_PROMO_CODE && pkg.id === MOSKITO_PROMO_PACKAGE_ID
    ? Math.round(rate * (1 - MOSKITO_PROMO_DISCOUNT))
    : rate;
}

async function insertIntoNeckerCupInquiries(data: {
  first_name: string;
  last_name: string;
  email: string;
  phone: string;
  package_interest?: string;
  message?: string;
  source?: string;
  status?: string;
}) {
  if (!SUPABASE_KEY || SUPABASE_KEY === 'YOUR_ANON_KEY_HERE') {
    throw new Error('Supabase API key not configured. Set VITE_SUPABASE_ANON_KEY in .env');
  }
  if (!data.first_name || !data.last_name || !data.email || !data.phone) {
    throw new Error('Missing required fields: first_name, last_name, email, phone');
  }

  const url = `${SUPABASE_URL}/rest/v1/necker_cup_inquiries`;
  console.log('[ReservationForm] POST', url, 'payload keys:', Object.keys(data));

  // Fire-and-forget insert. We do NOT request return=representation because
  // anon has no SELECT policy on necker_cup_inquiries (intentional — visitors
  // shouldn't be able to read other people's submissions). PostgREST would
  // surface the post-insert SELECT failure as a misleading 42501 RLS error.
  const response = await fetch(url, {
    method: 'POST',
    mode: 'cors',
    headers: {
      apikey: SUPABASE_KEY,
      Authorization: `Bearer ${SUPABASE_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    const text = await response.text();
    console.error('[ReservationForm] Supabase error', response.status, response.statusText, text);
    throw new Error(`Supabase ${response.status}: ${text.slice(0, 200)}`);
  }

  return { data: null, error: null };
}

const initialFormData = {
  requestType: 'inquiry',
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  package: '',
  numberOfGuests: '1',
  additionalComments: '',
  introduction: '',
  tennisLevel: '',
  guestName: '',
};

type FormData = typeof initialFormData;

import type { RequestType } from '@/app/context/ReservationFormContext';

export function ReservationForm({
  isOpen,
  onClose,
  initialPackageId = null,
  initialRequestType = 'inquiry',
}: {
  isOpen: boolean;
  onClose: () => void;
  initialPackageId?: string | null;
  initialRequestType?: RequestType;
}) {
  const [formData, setFormData] = useState<FormData>(initialFormData);
  const isReservation = formData.requestType === 'reservation';
  const requestLabel = isReservation ? 'Application' : 'Inquiry';
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [promoCode, setPromoCode] = useState('');
  const selectedPackage = getPackageById(formData.package);
  const earlyBird = earlyBirdAvailable(promoCode);

  useLayoutEffect(() => {
    if (!isOpen) return;
    const nextPromoCode = getPromoCodeFromUrl();
    const requestedPackageId = getPackageById(initialPackageId)?.id;
    const nextPackageId = nextPromoCode === MOSKITO_PROMO_CODE
      ? MOSKITO_PROMO_PACKAGE_ID
      : requestedPackageId;

    setPromoCode(nextPromoCode);
    setFormData((prev) => ({
      ...prev,
      requestType: initialRequestType,
      package: nextPackageId ?? '',
      numberOfGuests:
        nextPromoCode === MOSKITO_PROMO_CODE
          ? '2'
          : initialRequestType === 'reservation' && Number(prev.numberOfGuests) > 2
            ? '2'
            : prev.numberOfGuests,
    }));
  }, [isOpen, initialPackageId, initialRequestType]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
      ...(name === 'requestType' && value === 'reservation' && Number(prev.numberOfGuests) > 2
        ? { numberOfGuests: '2' }
        : {}),
      ...(name === 'package' &&
      value === MOSKITO_PROMO_PACKAGE_ID &&
      promoCode === MOSKITO_PROMO_CODE
        ? { numberOfGuests: '2' }
        : {}),
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      if (promoCode === EARLY_BIRD_2027 && !earlyBirdAvailable(promoCode)) {
        setPromoCode('');
        alert('The Early Bird offer has ended. Please review current pricing before submitting.');
        return;
      }
      if (isReservation && !['1', '2'].includes(formData.numberOfGuests)) {
        alert('Choose whether you are attending solo or with a guest.');
        return;
      }
      if (isReservation && formData.numberOfGuests === '2' && !formData.guestName.trim()) {
        alert('Please enter your guest’s full name.');
        return;
      }
      if (isReservation && !selectedPackage) {
        alert('Choose a package to apply.');
        return;
      }
      if (isReservation && !formData.introduction.trim()) {
        alert('Please add a short introduction before submitting your application.');
        return;
      }
      const hasMoskitoPromotion =
        promoCode === MOSKITO_PROMO_CODE && selectedPackage?.id === MOSKITO_PROMO_PACKAGE_ID;
      const selectedPackagePrice = (earlyBird || hasMoskitoPromotion) && selectedPackage
        ? getPackagePrice(selectedPackage, promoCode)
        : null;
      const messageLines = [
        `Request type: ${requestLabel}`,
        ...(earlyBird ? ['Event: Necker Cup 2027'] : []),
        ...(isReservation ? [
          `Applicant introduction: ${formData.introduction.trim()}`,
          `Tennis level: ${formData.tennisLevel}`,
          ...(Number(formData.numberOfGuests) > 1 ? [`Guest name: ${formData.guestName.trim()}`] : []),
        ] : []),
        ...(promoCode ? [`Promotion Code: ${promoCode}`] : []),
        ...(selectedPackagePrice !== null
          ? [
              `Package Price: ${formatPackagePrice(selectedPackagePrice)} per couple${
                hasMoskitoPromotion ? ' (2 guests)' : ''
              }`,
            ]
          : []),
        `Number of Guests: ${formData.numberOfGuests}`,
        `Additional Comments: ${formData.additionalComments || 'None'}`,
      ];
      const submissionData = {
        first_name: formData.firstName,
        last_name: formData.lastName,
        email: formData.email,
        phone: formData.phone,
        package_interest: formData.package || undefined,
        message: messageLines.join('\n'),
        source: promoCode ? `newsletter_promo_${promoCode}` : 'website_reservation_form',
        status: 'new',
      };

      const { error } = await insertIntoNeckerCupInquiries(submissionData);

      if (error) {
        alert(`Error submitting reservation: ${error}`);
        setIsSubmitting(false);
        return;
      }

      // The submission is already saved. A notification failure must not trigger a second insert.
      try {
        const notification = await fetch('/api/send-notification', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(submissionData),
        });
        if (!notification.ok) {
          throw new Error(`Notification service returned HTTP ${notification.status}`);
        }
      } catch (emailErr) {
        console.error('[ReservationForm] Email notification failed:', emailErr);
      }

      setSubmitSuccess(true);
      setTimeout(() => {
        setSubmitSuccess(false);
        setFormData(initialFormData);
        onClose();
      }, 5000);
    } catch (err) {
      const message = err instanceof Error ? err.message : String(err);
      console.error('Reservation submit error:', err);
      alert(`Error submitting reservation:\n\n${message}\n\nCheck DevTools (F12) → Console and Network for details. We're posting to: ${SUPABASE_URL}`);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm flex items-end sm:items-center justify-center sm:p-4" onClick={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="reservation-form-title"
        className="bg-white rounded-t-3xl sm:rounded-3xl shadow-2xl max-w-2xl w-full max-h-[95vh] sm:max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 bg-white border-b border-stone-200 px-5 sm:px-8 py-5 sm:py-6 flex items-center justify-between z-10">
          <h2 id="reservation-form-title" className="font-display text-2xl sm:text-3xl text-stone-900">{isReservation ? 'Necker Cup Application' : 'Necker Cup Inquiry'}</h2>
          <button type="button" aria-label="Close package form" onClick={onClose} className="w-10 h-10 rounded-full hover:bg-stone-100 flex items-center justify-center transition-colors">
            <X className="w-6 h-6 text-stone-600" />
          </button>
        </div>

        {submitSuccess ? (
          <div className="p-12 text-center">
            <div className="w-20 h-20 rounded-full bg-emerald-100 flex items-center justify-center mx-auto mb-6 animate-pulse">
              <Check className="w-12 h-12 text-emerald-800" />
            </div>
            <h3 className="font-display text-3xl text-emerald-800 mb-4">{requestLabel} received</h3>
            <p className="font-body text-lg text-stone-700 mb-4">Our team will follow up with you directly.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-5 sm:p-8 space-y-6">
            <fieldset>
              <legend className="font-display text-xl text-stone-900 mb-3">How can we help?</legend>
              <div className="flex flex-wrap gap-4 font-body">
                <label className="flex items-center gap-2">
                  <input type="radio" name="requestType" value="inquiry" checked={!isReservation} onChange={handleChange} />
                  Inquire
                </label>
                <label className="flex items-center gap-2">
                  <input type="radio" name="requestType" value="reservation" checked={isReservation} onChange={handleChange} />
                  Apply for a spot
                </label>
              </div>
              {selectedPackage && (
                <p className="mt-3 text-sm font-medium text-emerald-900" aria-live="polite">
                  {selectedPackage.name} · {formatPackagePrice(getPackagePrice(selectedPackage, promoCode))} per couple
                </p>
              )}
              {isReservation && <p className="mt-2 text-sm text-stone-600">Tell us a little about yourself. Our team will review your application and follow up about availability and next steps.</p>}
            </fieldset>
            {earlyBird ? (
              <div className="rounded-2xl border border-amber-300 bg-amber-50 p-4 text-sm text-stone-800" role="status">
                <strong>Necker Cup 2027 · Early Bird</strong>
                <p className="mt-1">To secure the offer, sign the booking agreement and pay a 50% deposit before January 15, 2027. The balance is due September 15, 2027.</p>
              </div>
            ) : promoCode && (
              <div className="rounded-2xl border border-amber-300 bg-amber-50 px-5 py-4" role="status">
                <p className="font-body text-xs font-semibold tracking-[0.16em] uppercase text-amber-800 mb-1">
                  Promotion applied: {promoCode}
                </p>
                <p className="font-body text-sm text-stone-700">
                  {promoCode === MOSKITO_PROMO_CODE
                    ? 'Your inquiry is tagged for the limited 10% Moskito Island spectator promotion.'
                    : 'Your inquiry will include this promotion code for our reservations team.'}
                </p>
              </div>
            )}
            <div>
              <h3 className="font-display text-xl text-stone-900 mb-4">Personal Information</h3>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="font-body text-sm text-stone-700 mb-2 block">First Name *</label>
                  <input type="text" name="firstName" value={formData.firstName} onChange={handleChange} required className="w-full px-4 py-3 rounded-xl border border-stone-300 focus:border-emerald-800 focus:ring-2 focus:ring-emerald-800/20 outline-none font-body" />
                </div>
                <div>
                  <label className="font-body text-sm text-stone-700 mb-2 block">Last Name *</label>
                  <input type="text" name="lastName" value={formData.lastName} onChange={handleChange} required className="w-full px-4 py-3 rounded-xl border border-stone-300 focus:border-emerald-800 focus:ring-2 focus:ring-emerald-800/20 outline-none font-body" />
                </div>
              </div>
            </div>

            <div>
              <h3 className="font-display text-xl text-stone-900 mb-4">Contact Information</h3>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="font-body text-sm text-stone-700 mb-2 block">Email *</label>
                  <input type="email" name="email" value={formData.email} onChange={handleChange} required className="w-full px-4 py-3 rounded-xl border border-stone-300 focus:border-emerald-800 focus:ring-2 focus:ring-emerald-800/20 outline-none font-body" />
                </div>
                <div>
                  <label className="font-body text-sm text-stone-700 mb-2 block">Phone *</label>
                  <input type="tel" name="phone" value={formData.phone} onChange={handleChange} required className="w-full px-4 py-3 rounded-xl border border-stone-300 focus:border-emerald-800 focus:ring-2 focus:ring-emerald-800/20 outline-none font-body" />
                </div>
              </div>
            </div>

            <div>
              <h3 className="font-display text-xl text-stone-900 mb-4">Package Selection{!isReservation && ' (optional)'}</h3>
              <div className="space-y-3">
                {packages.map((pkg) => {
                  const displayedPrice = getPackagePrice(pkg, promoCode);
                  const regularPrice = pkg.nextYearPrice ?? pkg.price;
                  const isDiscounted = displayedPrice !== regularPrice;

                  return (
                    <label
                      key={pkg.id}
                      className={`flex items-start gap-3 p-4 border-2 rounded-xl cursor-pointer transition-colors ${
                        formData.package === pkg.id
                          ? 'border-emerald-800 bg-emerald-50/50'
                          : 'border-stone-200 hover:border-emerald-800'
                      }`}
                    >
                      <input
                        type="radio"
                        name="package"
                        required={isReservation}
                        value={pkg.id}
                        checked={formData.package === pkg.id}
                        onChange={handleChange}
                        className="mt-1 w-5 h-5 text-emerald-800 focus:ring-emerald-800"
                      />
                      <div>
                        <span className="font-body font-medium text-stone-900 block">
                          {pkg.name}
                          {isPackageSoldOut(pkg) ? ' (2027 interest)' : ''}
                        </span>
                        <span className="font-body text-sm text-emerald-800 mt-1 flex flex-wrap items-center gap-2">
                          {isDiscounted ? (
                            <>
                              <span className="text-stone-500 line-through">{formatPackagePrice(regularPrice)}</span>
                              <span className="font-semibold">{formatPackagePrice(displayedPrice)} per couple (2 guests)</span>
                              <span className="rounded-full bg-amber-100 px-2 py-0.5 text-xs font-semibold text-amber-800">
                                {earlyBird ? 'Early Bird' : '10% off'}
                              </span>
                            </>
                          ) : (
                            <>{formatPackagePrice(pkg.nextYearPrice ?? pkg.price)} per couple{pkg.nextYearPrice !== undefined ? ' (2027)' : ''}</>
                          )}
                        </span>
                        <span className="font-body text-sm text-stone-500 mt-1 block leading-relaxed">{pkg.desc}</span>
                      </div>
                    </label>
                  );
                })}
              </div>
            </div>

            <div>
              <h3 className="font-display text-xl text-stone-900 mb-4">Booking Details</h3>
              <div>
                <label htmlFor="party-size" className="font-body text-sm text-stone-700 mb-2 block">{isReservation ? 'Who is attending?' : 'Number of Guests'}</label>
                <select id="party-size" name="numberOfGuests" value={formData.numberOfGuests} onChange={handleChange} required className="w-full px-4 py-3 rounded-xl border border-stone-300 focus:border-emerald-800 focus:ring-2 focus:ring-emerald-800/20 outline-none font-body">
                  {isReservation ? (
                    <>
                      <option value="1">Just me (1 person)</option>
                      <option value="2">Me and a guest (2 people)</option>
                    </>
                  ) : [1, 2, 3, 4, 5, 6].map((num) => (
                    <option key={num} value={num}>{num} {num === 1 ? 'Guest' : 'Guests'}</option>
                  ))}
                </select>
              </div>
            </div>

            {isReservation && (
              <fieldset className="grid gap-4 sm:grid-cols-2">
                <legend className="font-display text-xl text-stone-900 mb-3">Player and guest details</legend>
                <label className="font-body text-sm text-stone-700">
                  Tennis level
                  <select name="tennisLevel" value={formData.tennisLevel} onChange={handleChange} required className="mt-2 block w-full rounded-xl border border-stone-300 bg-white px-4 py-3">
                    <option value="">Select your level</option>
                    <option>Beginner</option>
                    <option>Intermediate</option>
                    <option>Advanced</option>
                    <option>Competitive</option>
                    <option>Spectator / not playing</option>
                  </select>
                </label>
                {Number(formData.numberOfGuests) > 1 && (
                  <label className="font-body text-sm text-stone-700">
                    Guest full name
                    <input name="guestName" value={formData.guestName} onChange={handleChange} required maxLength={150} className="mt-2 block w-full rounded-xl border border-stone-300 px-4 py-3" />
                  </label>
                )}
              </fieldset>
            )}
            {isReservation && (
              <div>
                <label htmlFor="applicant-introduction" className="font-display text-xl text-stone-900 mb-3 block">Tell us a little about yourself</label>
                <textarea id="applicant-introduction" name="introduction" value={formData.introduction} onChange={handleChange} required maxLength={1000} rows={4} placeholder="What interests you about joining the Necker Cup?" className="w-full px-4 py-3 rounded-xl border border-stone-300 focus:border-emerald-800 focus:ring-2 focus:ring-emerald-800/20 outline-none font-body" />
              </div>
            )}
            <div>
              <h3 className="font-display text-xl text-stone-900 mb-4">Additional Questions</h3>
              <div>
                <label className="font-body text-sm text-stone-700 mb-2 block">Additional Comments</label>
                <textarea name="additionalComments" value={formData.additionalComments} onChange={handleChange} rows={3} placeholder="Any additional comments or questions..." className="w-full px-4 py-3 rounded-xl border border-stone-300 focus:border-emerald-800 focus:ring-2 focus:ring-emerald-800/20 outline-none font-body resize-none" />
              </div>
            </div>

            {isReservation && (
              <section aria-labelledby="booking-terms-heading" className="rounded-xl border border-stone-200 bg-stone-50 p-4 font-body text-sm text-stone-700">
                <h3 id="booking-terms-heading" className="mb-2 font-semibold text-stone-900">Booking terms</h3>
                <p>Submitting an application does not secure a spot. Your booking is secured only once the formal booking agreement has been signed and the 50% deposit has been received.</p>
                <p className="mt-2">{earlyBird ? 'The balance is due September 15, 2027.' : 'The remaining balance must be paid in full before September 15, 2027.'} No payment is collected with this application.</p>
              </section>
            )}
            <div className="pt-6 border-t border-stone-200 flex gap-4">
              <button type="button" onClick={onClose} className="flex-1 px-2 sm:px-6 py-4 rounded-xl border-2 border-stone-300 text-stone-700 font-body font-medium hover:bg-stone-50 transition-all">
                Cancel
              </button>
              <button type="submit" disabled={isSubmitting} className="flex-1 px-2 sm:px-6 py-4 rounded-xl bg-emerald-800 text-white font-body font-medium hover:bg-emerald-900 transition-all disabled:opacity-50 disabled:cursor-not-allowed">
                {isSubmitting ? 'Submitting...' : isReservation ? 'Submit Application' : 'Send Inquiry'}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
