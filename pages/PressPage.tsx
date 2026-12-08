import { Link } from 'react-router-dom';
import { formatPackagePrice, packages } from '@/app/data/packages';

const pastGuests = [
  { category: 'Tennis', names: 'Rafael Nadal, Novak Djokovic, Björn Borg, Martina Navratilova, Rod Laver, Caroline Wozniacki, Juan Martín del Potro, and Mike Bryan' },
  { category: 'Golf', names: 'Sir Nick Faldo, Greg Norman, Bryson DeChambeau, Tommy Fleetwood, Sam Burns, and Matt Kuchar' },
  { category: 'Music and entertainment', names: 'Andrea Bocelli, Darius Rucker, Jimmy Buffett, Kenny Chesney, Pitbull, Jewel, and Sean Paul' },
  { category: 'Celebrity guests', names: 'Jamie Foxx, Kate Upton, and Kevin Costner' },
];

const charitableBeneficiaries = [
  'Virgin Unite',
  'National Tennis Foundation',
  'BVI Lawn Tennis Association',
  'Inspiring Children Foundation',
  'Andrea Bocelli Foundation',
  'Rafa Nadal Foundation',
  'Novak Djokovic Foundation',
  'Bryan Brothers Foundation',
  'USTA Foundation',
  'Boys & Girls Club of Sarasota',
  'South Atlanta Community Tennis',
  'John McEnroe Foundation',
];

export function PressPage() {
  return (
    <section className="bg-stone-50 px-6 pb-24 pt-36 sm:pt-44">
      <div className="mx-auto max-w-3xl">
        <h1 className="font-display text-5xl text-stone-900 sm:text-7xl">Press</h1>
        <p className="mt-5 font-body text-lg text-stone-600">The Necker Cup is a six-day pro-am tennis event on Sir Richard Branson’s private Necker Island in the British Virgin Islands. The event is organized by Premier Live and led by Rem Reynolds, CEO of Premier Live and Co-Founder of the Necker Cup. It brings together tennis, golf, live music, and charitable fundraising.</p>

        <section aria-labelledby="press-facts" className="mt-10 rounded-3xl bg-emerald-950 p-6 text-white sm:p-8">
          <h2 id="press-facts" className="font-display text-3xl">2027 event facts</h2>
          <dl className="mt-5 grid gap-5 font-body sm:grid-cols-2">
            <div><dt className="text-emerald-200">Edition</dt><dd>Returns for its 16th year</dd></div>
            <div><dt className="text-emerald-200">Dates</dt><dd>Saturday, November 27 – Thursday, December 2, 2027</dd></div>
            <div><dt className="text-emerald-200">Location</dt><dd>Necker Island, British Virgin Islands</dd></div>
            <div><dt className="text-emerald-200">Charitable impact</dt><dd>Over $10 million donated to charitable causes</dd></div>
          </dl>
        </section>

        <section aria-labelledby="press-past-guests" className="mt-12">
          <h2 id="press-past-guests" className="font-display text-3xl text-stone-900">Past participants and performers</h2>
          <dl className="mt-5 grid gap-6 font-body sm:grid-cols-2">
            {pastGuests.map(({ category, names }) => (
              <div key={category}>
                <dt className="font-semibold text-stone-900">{category}</dt>
                <dd className="mt-1 leading-relaxed text-stone-600">{names}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section aria-labelledby="press-charities" className="mt-12">
          <h2 id="press-charities" className="font-display text-3xl text-stone-900">Charities and causes supported</h2>
          <p className="mt-4 font-body leading-relaxed text-stone-700">The Necker Cup is a for-profit event that supports charitable causes. Over the years, it has donated more than $10 million to charities through its charity auction and by donating event spots that nonprofit partners can use to raise funds.</p>
          <ul className="mt-5 list-disc space-y-1 pl-5 font-body text-stone-700 sm:columns-2">
            {charitableBeneficiaries.map((name) => <li key={name}>{name}</li>)}
          </ul>
          <p className="mt-4 font-body text-sm text-stone-600">In 2017, the event also supported Virgin Unite’s BVI Community Support Appeal to help rebuild after Hurricane Irma.</p>
          <Link to="/charity" className="mt-4 inline-block font-body text-emerald-800 underline">Read more about our charitable impact</Link>
        </section>

        <section aria-labelledby="press-pricing" className="mt-12">
          <h2 id="press-pricing" className="font-display text-3xl text-stone-900">2027 package pricing</h2>
          <p className="mt-2 font-body text-sm text-stone-600">Prices in USD per couple for five nights.</p>
          <dl className="mt-4 divide-y divide-stone-200 border-y border-stone-200 font-body">
            {packages.map((pkg) => (
              <div key={pkg.id} className="flex flex-wrap justify-between gap-x-5 gap-y-1 py-3">
                <dt className="text-stone-700">{pkg.name}</dt>
                <dd className="font-semibold text-emerald-900">{formatPackagePrice(pkg.nextYearPrice ?? pkg.price)}</dd>
              </div>
            ))}
          </dl>
          <Link to="/packages" className="mt-4 inline-block font-body text-emerald-800 underline">View package details</Link>
        </section>

        <address className="mt-10 space-y-3 rounded-3xl border border-stone-200 bg-white p-6 font-body not-italic sm:p-8">
          <h2 className="font-display text-2xl text-stone-900">Media contact</h2>
          <p className="text-stone-700">Rem Reynolds, CEO of Premier Live and Co-Founder of the Necker Cup</p>
          <a href="mailto:rem@premierlive.com" className="block text-emerald-800 underline">rem@premierlive.com</a>
          <a href="tel:+16784786649" className="block text-emerald-800 underline">678-478-6649</a>
        </address>
      </div>
    </section>
  );
}
