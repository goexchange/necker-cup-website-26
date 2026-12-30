import sponsors from '@/app/data/mobileSponsors.json';

export function SponsorRoster() {
  return (
    <div className="space-y-10">
      <p className="text-center font-body text-sm text-stone-600">2026 Necker Cup sponsors</p>
      {[...new Set(sponsors.map(({ tier }) => tier))].map(tier => (
        <section key={tier}>
          <h3 className="mb-4 text-center font-body text-sm font-semibold uppercase tracking-wider text-stone-600">{tier}s</h3>
          <ul className="flex flex-wrap justify-center gap-3 sm:gap-5">
            {sponsors.filter(sponsor => sponsor.tier === tier).map(({ name, logo, website }) => {
              const content = <>
                {logo && <img src={logo} alt="" loading="lazy" decoding="async" className="mb-3 h-14 w-full object-contain" onError={event => { event.currentTarget.hidden = true; }} />}
                <span>{name}</span>
              </>;
              const card = 'flex h-full flex-col items-center justify-center rounded-xl border border-stone-200 bg-white p-4 text-center font-body text-sm text-stone-800';
              return (
                <li key={name} className="w-[calc(50%-0.5rem)] sm:w-48">
                  {website ? <a href={website} className={`${card} hover:border-emerald-700 hover:underline`}>{content}</a> : <div className={card}>{content}</div>}
                </li>
              );
            })}
          </ul>
        </section>
      ))}
    </div>
  );
}
