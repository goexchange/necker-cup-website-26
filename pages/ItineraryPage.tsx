import events from '@/app/data/itinerary2027.json';

const days = [...new Set(events.map(({ date }) => date))];
const dateFormat = new Intl.DateTimeFormat('en-US', {
  weekday: 'long', month: 'short', day: 'numeric', timeZone: 'UTC',
});

function displayTime(value: string | null) {
  const match = value?.match(/T(\d{2}):(\d{2})/);
  if (!match) return 'Time TBC';
  const hour = Number(match[1]);
  return `${hour % 12 || 12}:${match[2]} ${hour < 12 ? 'AM' : 'PM'}`;
}

export function ItineraryPage() {
  return (
    <main className="bg-stone-50 px-6 pb-24 pt-36 sm:pt-44">
      <header className="mx-auto mb-10 max-w-3xl text-center">
        <p className="font-body text-sm uppercase tracking-widest text-emerald-800">November 27 – December 2, 2027</p>
        <h1 className="mt-3 font-display text-4xl text-stone-900 sm:text-6xl">Itinerary &amp; Running Order</h1>
        <p className="mt-4 text-stone-600">Your day-by-day guide to Necker Cup 2027. All times are local to the British Virgin Islands.</p>
        <p className="mt-2 text-sm text-stone-600">Draft itinerary. Musical performers to be announced. Schedule subject to confirmation.</p>
      </header>
      <p className="mx-auto mb-2 max-w-7xl text-sm text-stone-600 md:hidden">Swipe across to see venues and categories.</p>
      <div className="mx-auto max-w-7xl overflow-x-auto rounded-2xl border border-stone-200 bg-white" role="region" aria-label="2027 running order" tabIndex={0}>
        <table className="w-full min-w-[760px] text-left text-sm">
          <caption className="sr-only">Necker Cup 2027 public schedule</caption>
          <thead className="bg-emerald-900 text-white">
            <tr>{['Day', 'Time', 'Activity', 'Venue', 'Category'].map(label => <th key={label} scope="col" className="px-4 py-3">{label}</th>)}</tr>
          </thead>
          {days.map(date => {
            const dailyEvents = events.filter(event => event.date === date);
            return (
              <tbody key={date} className="border-t-2 border-stone-200">
                {dailyEvents.map((event, index) => (
                  <tr key={event.id} className="border-b border-stone-100 align-top">
                    {index === 0 && <th scope="rowgroup" rowSpan={dailyEvents.length} className="min-w-32 bg-stone-100 p-4"><time dateTime={date}>{dateFormat.format(new Date(date))}</time></th>}
                    <td className="min-w-28 p-4">{displayTime(event.start)}{event.end && <span className="block text-xs text-stone-600">to {displayTime(event.end)}</span>}</td>
                    <th scope="row" className="min-w-56 p-4 font-semibold">{event.title}{event.summary && <p className="mt-1 font-normal text-stone-600">{event.summary}</p>}</th>
                    <td className="p-4 text-stone-700">{event.venue || 'TBC'}</td>
                    <td className="p-4"><div className="flex flex-wrap gap-1">{event.categories.map(category => <span className="rounded-full bg-emerald-50 px-2 py-1 text-xs text-emerald-900" key={category}>{category}</span>)}</div></td>
                  </tr>
                ))}
              </tbody>
            );
          })}
        </table>
      </div>
    </main>
  );
}
