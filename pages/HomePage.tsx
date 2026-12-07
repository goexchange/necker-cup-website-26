import { useState, useEffect, startTransition } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Play, ChevronDown, Check, X } from 'lucide-react';
import { useReservationForm } from '@/app/context/ReservationFormContext';
import { publicImages } from '@/app/lib/publicImages';
import { packages, isPackageSoldOut } from '@/app/data/packages';
import { PackageCardFooter } from '@/app/components/PackageCardFooter';
import { PackageSoldOutBanner } from '@/app/components/PackageSoldOutBanner';

const galleryImages = [
  publicImages.crowdPavilionCourt,
  publicImages.trophyCeremonyCourt,
  publicImages.singerGuitarStage,
  publicImages.golfSwingOcean,
  publicImages.beachJumpFun,
  publicImages.dinnerBeachEvening,
];

const agenda = [
  { day: 'Monday', date: 'November 30', events: [{ time: '2:00 PM', title: 'Guest Arrival & Welcome', desc: 'Check-in to your private villa' }, { time: '6:00 PM', title: 'Opening Reception', desc: 'Champagne welcome on the beach' }, { time: '8:00 PM', title: 'Welcome Dinner', desc: 'Beachside dining under the stars' }] },
  { day: 'Tuesday', date: 'December 1', events: [{ time: '8:00 AM', title: 'Breakfast & Warm-up', desc: 'Light training session' }, { time: '10:00 AM', title: 'Pro-Am Matches Begin', desc: 'Round-robin tournament starts' }, { time: '1:00 PM', title: 'Lunch on the Lawn', desc: 'Casual island cuisine' }, { time: '4:00 PM', title: 'Afternoon Matches', desc: 'Doubles competition' }, { time: '7:00 PM', title: 'Cocktails & Sunset', desc: 'Clifftop bar gathering' }] },
  { day: 'Wednesday', date: 'December 2', events: [{ time: '9:00 AM', title: 'Tennis Clinic', desc: 'Private coaching with pros' }, { time: '12:00 PM', title: 'Free Time', desc: 'Beach, spa, or water sports' }, { time: '7:00 PM', title: 'Dinner', desc: 'Special dinner before the evening performance' }, { time: '9:00 PM', title: 'Live Musical Performance', desc: 'Intimate performance at the Great House' }] },
  { day: 'Thursday', date: 'December 3', events: [{ time: '10:00 AM', title: 'Semi-Final Matches', desc: 'Championship bracket begins' }, { time: '2:00 PM', title: 'Island Excursion', desc: 'Snorkeling & sailing adventure' }, { time: '7:00 PM', title: 'Charity Dinner & Auction', desc: 'Support our charitable partners' }, { time: '9:30 PM', title: 'End of the World Party', desc: 'The ultimate celebration' }] },
  { day: 'Friday', date: 'December 4', events: [{ time: '10:00 AM', title: 'Championship Finals', desc: 'Trophy matches' }, { time: '1:00 PM', title: 'Awards Luncheon', desc: 'Celebration & trophy presentation' }, { time: '4:00 PM', title: 'Free Afternoon', desc: 'Relax and enjoy the island' }, { time: '8:00 PM', title: 'Farewell Gala', desc: 'Black-tie dinner celebration' }] },
  { day: 'Saturday', date: 'December 5', events: [{ time: '10:00 AM', title: 'Departure Day', desc: 'Breakfast & fond farewells' }] },
];

const sponsors = { presenting: ['Virgin Limited Edition', 'Premier Live'], premier: ['IGY Trident', 'Northrop & Johnson', 'Fraser Yachts', 'MarineMax'], partners: ['Inglot Cosmetics', 'Mallory Agency', 'Red Hospitality'] };

const heroSlides = [
  '/images/necker-cup-hero-group.jpg',
  publicImages.crowdPavilionCourt,
  publicImages.groupPhotoMoskito,
  publicImages.legendsMusicBand,
  publicImages.bransonBorgCelebrate,
];

export function HomePage() {
  const [activePackage, setActivePackage] = useState(1);
  const [showVideo, setShowVideo] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);
  const { openForm } = useReservationForm();
  const navigate = useNavigate();
  const [activityLightbox, setActivityLightbox] = useState<number | null>(null);
  
  useEffect(() => {
    const hash = window.location.hash?.slice(1);
    if (hash) {
      const el = document.getElementById(hash);
      if (el) setTimeout(() => el.scrollIntoView({ behavior: 'smooth' }), 100);
    }
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="min-h-screen bg-stone-50 antialiased">
      <section className="relative h-screen min-h-[700px] flex items-end overflow-hidden">
        {heroSlides.map((slide, i) => (
          <div
            key={i}
            className={`absolute inset-0 bg-cover bg-center hero-slide ${currentSlide === i ? 'opacity-100 hero-slide-active' : 'opacity-0'}`}
            style={{ backgroundImage: `url('${slide}')` }}
          />
        ))}
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-900/60 via-teal-800/50 to-cyan-900/60" />
        <div className="absolute inset-0 gradient-radial" />
        <div className="absolute bottom-0 left-0 right-0 h-1/2 bg-gradient-to-t from-black/40 to-transparent" />
        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 lg:px-12 pb-20 lg:pb-32">
          <div className="max-w-3xl">
            <p className="font-body text-white/70 text-sm tracking-[0.3em] uppercase mb-6 animate-fade-up">November 29 – December 4, 2026</p>
            <h1 className="font-display text-5xl md:text-7xl lg:text-8xl text-white leading-[0.95] mb-4 animate-fade-up-delay-1 text-shadow-hero">Necker Cup 26</h1>
            <p className="font-display text-xl md:text-2xl text-white/90 mb-8 animate-fade-up-delay-1">Fun, friendship, charity - and tennis</p>
            <p className="font-body text-lg md:text-xl text-white/90 leading-relaxed max-w-xl mb-10 animate-fade-up-delay-2">Will you join us for the 15th Annual Necker Cup? World-class pro-am tennis, golf, music, charity dinner & End of the World party—and much more.</p>
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 animate-fade-up-delay-3">
              <Link
                to="/packages"
                onClick={(event) => {
                  event.preventDefault();
                  startTransition(() => navigate('/packages'));
                }}
                className="font-body bg-white text-stone-900 px-6 sm:px-8 py-3.5 sm:py-4 rounded-full text-sm font-medium tracking-wide hover:bg-stone-100 transition-colors duration-200 text-center"
              >
                Explore Packages
              </Link>
              <button onClick={() => setShowVideo(true)} className="font-body border-2 border-white/40 text-white px-6 sm:px-8 py-3.5 sm:py-4 rounded-full text-sm tracking-wide hover:bg-white/10 transition-colors duration-200 backdrop-blur-sm flex items-center justify-center gap-2"><Play className="w-4 h-4 flex-shrink-0" />Watch Last Year's Video</button>
            </div>
          </div>
          <div className="absolute right-6 lg:right-12 bottom-20 lg:bottom-32 hidden lg:block animate-fade-up-delay-3">
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 hover:bg-white/15 transition-all duration-300">
              <p className="font-body text-white/60 text-xs tracking-widest uppercase mb-2">Past guests</p>
              <p className="font-display text-white text-2xl mb-1">World-Class Artists</p>
              <p className="font-display text-white/80 text-lg italic">Florida Georgia Line · Jamie Foxx · Pitbull</p>
            </div>
          </div>
          <div className="absolute bottom-16 left-1/2 -translate-x-1/2 flex gap-2">
            {heroSlides.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentSlide(i)}
                className={`w-2 h-2 rounded-full transition-all duration-500 ${currentSlide === i ? 'bg-white w-6' : 'bg-white/40 hover:bg-white/60'}`}
                aria-label={`Go to slide ${i + 1}`}
              />
            ))}
          </div>
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-float"><ChevronDown className="w-6 h-6 text-white/60" /></div>
        </div>
      </section>

      {showVideo && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-sm" onClick={() => setShowVideo(false)}>
          <button onClick={() => setShowVideo(false)} className="absolute top-6 right-6 text-white/80 hover:text-white transition-colors" aria-label="Close video">
            <X className="w-8 h-8" />
          </button>
          <div className="relative w-full max-w-5xl mx-4 aspect-video" onClick={(e) => e.stopPropagation()}>
            <iframe
              src="https://www.youtube.com/embed/Jlj-Egj1aTI?autoplay=1&rel=0"
              title="Necker Cup Film"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="absolute inset-0 w-full h-full rounded-2xl"
            />
          </div>
        </div>
      )}

      {/* ACTIVITY MARQUEE */}
      <div className="bg-stone-900 py-6 overflow-hidden">
        <div className="marquee-track">
          {[
            { src: '/images/tennis-action-blue.jpg', label: 'Tennis' },
            { src: '/images/branson-borg-celebrate.jpg', label: 'Legends' },
            { src: '/images/guitar-performance.jpg', label: 'Live Music' },
            { src: '/images/necker-open-champion.jpg', label: 'Champion' },
            { src: '/images/dinner-table-guests.jpg', label: 'Gala Dinner' },
            { src: '/images/pro-portrait-fila.jpg', label: 'The Pros' },
            { src: '/images/group-photo-court.jpg', label: 'The Group' },
            { src: '/images/branson-piano-group.jpg', label: 'Backstage' },
            { src: '/images/event-live-music.jpg', label: 'Celebration' },
            { src: '/images/match-announcer.jpg', label: 'Match Day' },
            { src: '/images/tennis-action-backhand.jpg', label: 'On Court' },
            { src: '/images/pro-portrait-smile.jpg', label: 'All Smiles' },
            { src: '/images/tennis-action-blue.jpg', label: 'Tennis' },
            { src: '/images/branson-borg-celebrate.jpg', label: 'Legends' },
            { src: '/images/guitar-performance.jpg', label: 'Live Music' },
            { src: '/images/necker-open-champion.jpg', label: 'Champion' },
            { src: '/images/dinner-table-guests.jpg', label: 'Gala Dinner' },
            { src: '/images/pro-portrait-fila.jpg', label: 'The Pros' },
            { src: '/images/group-photo-court.jpg', label: 'The Group' },
            { src: '/images/branson-piano-group.jpg', label: 'Backstage' },
            { src: '/images/event-live-music.jpg', label: 'Celebration' },
            { src: '/images/match-announcer.jpg', label: 'Match Day' },
            { src: '/images/tennis-action-backhand.jpg', label: 'On Court' },
            { src: '/images/pro-portrait-smile.jpg', label: 'All Smiles' },
          ].map((item, i) => (
            <div key={i} className="flex-shrink-0 mx-2 group relative">
              <img
                src={item.src}
                alt={item.label}
                loading="lazy"
                decoding="async"
                className="w-20 h-20 sm:w-24 sm:h-24 rounded-lg object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-300"
              />
              <div className="absolute inset-0 flex items-end rounded-lg overflow-hidden">
                <span className="w-full text-center font-body text-white text-[10px] sm:text-xs py-1 bg-gradient-to-t from-black/70 to-transparent">{item.label}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <section id="experience" className="py-24 lg:py-40">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
            <div>
              <p className="font-body text-emerald-800 text-sm tracking-[0.2em] uppercase mb-6">About the Necker Cup</p>
              <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-stone-900 leading-[1.1] mb-8">Fun, friendship, charity—<br /><span className="italic text-emerald-800">and tennis.</span></h2>
              <p className="font-body text-stone-600 text-lg leading-relaxed mb-6">The Necker Cup is a six-day, five-night all-inclusive pro-am tennis tournament on Sir Richard Branson's private Necker Island in the British Virgin Islands. Founded in 2012 the event is organized by Premier Live and sells out each year.</p>
              <p className="font-body text-stone-600 text-lg leading-relaxed mb-6">ATP and WTA tour players and legends are paired with amateur teams of all skill levels. A handicapped scoring format keeps things competitive for everyone. Teams of up to two amateurs partner with a pro; over several days of round-robin play, the top teams advance to compete for the coveted Necker Cup trophy.</p>
              <p className="font-body text-stone-600 text-lg leading-relaxed mb-10">The week builds toward a Pro Exhibition match on the final day, then the Charity Dinner & Auction and the legendary End of the World party. The 2026 Necker Cup benefits the National Tennis Foundation and Virgin Unite and number of other worthy charities.</p>
              <div className="flex gap-12">
                {[['5', 'Nights'], ['6', 'Days'], ['Pro-Am', 'Tennis']].map(([num, label]) => (
                  <div key={label}><p className="font-display text-5xl text-emerald-800 mb-1">{num}</p><p className="font-body text-stone-500 text-sm">{label}</p></div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="aspect-[4/5] rounded-3xl bg-gradient-to-br from-emerald-800/20 to-teal-700/30 overflow-hidden shadow-2xl bg-cover bg-center hover:scale-[1.02] transition-transform duration-500" style={{ backgroundImage: `url('${publicImages.groupPhotoMoskito}')` }} />
              <div className="absolute -bottom-8 -left-8 w-48 h-64 rounded-2xl shadow-xl hidden lg:block bg-cover bg-center hover:scale-105 transition-transform duration-500" style={{ backgroundImage: `url('${publicImages.tennisActionBackhand}')` }} />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-stone-900 py-24 text-white lg:py-32">
        <div className="mx-auto max-w-6xl px-6 lg:px-12">
          <div className="mb-10 text-center">
            <p className="mb-4 font-body text-sm uppercase tracking-[0.2em] text-teal-300">
              Watch the Film
            </p>
            <h2 className="mb-5 font-display text-4xl leading-tight md:text-5xl">
              Experience the <span className="italic text-teal-300">Necker Cup</span>
            </h2>
            <p className="mx-auto max-w-2xl font-body text-lg leading-relaxed text-white/70">
              Six unforgettable days of world-class tennis, island adventure, live music, and giving back.
            </p>
          </div>
          <div className="aspect-video overflow-hidden rounded-2xl border border-white/10 bg-black shadow-2xl">
            <iframe
              className="h-full w-full"
              src="https://www.youtube-nocookie.com/embed/Jlj-Egj1aTI?rel=0"
              title="Necker Cup 2025"
              loading="lazy"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          </div>
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {[
              {
                id: 'a6WGP9lHPx0',
                title: 'Necker Cup Broadcast',
              },
              {
                id: 'rdPDdn-vEVA',
                title: '2013 Necker Cup with Sir Richard Branson, Rafa Nadal and Jimmy Buffett',
              },
            ].map((video) => (
              <div key={video.id}>
                <div className="aspect-video overflow-hidden rounded-xl border border-white/10 bg-black shadow-xl">
                  <iframe
                    className="h-full w-full"
                    src={`https://www.youtube-nocookie.com/embed/${video.id}?rel=0`}
                    title={video.title}
                    loading="lazy"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allowFullScreen
                  />
                </div>
                <p className="mt-3 font-body text-sm leading-relaxed text-white/70">{video.title}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="packages" className="py-24 lg:py-32 bg-stone-100">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="text-center mb-16">
            <p className="font-body text-emerald-800 text-sm tracking-[0.2em] uppercase mb-4">Event Packages</p>
            <h2 className="font-display text-4xl md:text-5xl text-stone-900 mb-4">Necker Cup Pro-Am <span className="italic">Player & Spectator</span></h2>
            <p className="font-body text-stone-600 max-w-2xl mx-auto">November 29 – December 4, 2026. Stay on Necker Island or at the Branson Beach Estate on Moskito Island (5–7 min boat ride).</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {packages.map((pkg, i) => (
              <div key={pkg.id} className={`group relative overflow-hidden bg-white rounded-3xl p-6 sm:p-8 lg:p-10 transition-all duration-500 cursor-pointer ${activePackage === i ? 'shadow-2xl shadow-emerald-900/10 scale-[1.02] ring-2 ring-emerald-800/20' : 'shadow-lg hover:shadow-xl hover:scale-[1.01]'}`} onClick={() => setActivePackage(i)}>
                {isPackageSoldOut(pkg) && <PackageSoldOutBanner />}
                {activePackage === i && !isPackageSoldOut(pkg) && <div className="absolute top-6 right-6 w-8 h-8 rounded-full bg-emerald-600 flex items-center justify-center"><Check className="w-5 h-5 text-white" /></div>}
                <p className="font-body text-stone-400 text-xs tracking-widest uppercase mb-4">{pkg.nights}</p>
                <h3 className="font-display text-2xl lg:text-3xl text-stone-900 mb-4 leading-tight">{pkg.name}</h3>
                <p className="font-body text-stone-500 mb-8 leading-relaxed text-sm">{pkg.desc}</p>
                <PackageCardFooter pkg={pkg} onReserve={openForm} />
              </div>
            ))}
          </div>
          <div className="text-center mt-12"><p className="font-body text-stone-500 text-sm">When we say at leisure—amenities and activities are included (except the Spa). Day 6: depart after breakfast; boats to Terrance B. Lettsome Airport (Beef Island) by 12 noon.</p></div>
        </div>
      </section>

      <section className="py-24 lg:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <p className="font-body text-emerald-800 text-sm tracking-[0.2em] uppercase mb-6">Activities Beyond Tennis</p>
          <p className="font-body text-stone-600 text-lg md:text-xl leading-relaxed max-w-3xl mb-10">When they say "at leisure," guests have full access to everything the island has to offer: kiteboarding and kite surfing, sailing (including Hobie Cat races), wakeboarding, snorkeling and scuba diving, paddleboarding, beach tennis and pickleball, swimming pools and hot tubs, lemur feeding, tortoise encounters, island walks and hiking. Spa services are one of the few things not included.</p>

          <div
            className="flex gap-4 overflow-x-auto pb-4 snap-x snap-mandatory"
            style={{ scrollbarColor: '#a8a29e transparent' }}
          >
            {[
              { src: publicImages.beachDockGroup, label: 'Water Sports' },
              { src: publicImages.golfSwingOcean, label: 'Golf' },
              { src: publicImages.beachJumpFun, label: 'Island Fun' },
              { src: publicImages.dinnerBeachEvening, label: 'Island Dining' },
              { src: publicImages.islandGolfCourse, label: 'The Course' },
              { src: publicImages.islandDog, label: 'Island Life' },
              { src: publicImages.bransonCourtsideMic, label: 'Courtside' },
              { src: publicImages.singerGuitarStage, label: 'Performances' },
              { src: publicImages.trophyCeremonyCourt, label: 'Champions' },
              { src: publicImages.dinnerWidePalms, label: 'Dining' },
            ].map((item, i) => (
              <button
                key={i}
                onClick={() => setActivityLightbox(i)}
                className="group relative flex-shrink-0 w-[calc(25%-12px)] min-w-[200px] aspect-[3/4] rounded-2xl overflow-hidden snap-start"
              >
                <img
                  src={item.src}
                  alt={item.label}
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <h3 className="font-display text-xl text-white">{item.label}</h3>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ACTIVITY LIGHTBOX */}
      {activityLightbox !== null && (() => {
        const allActivityImages = [
          { src: publicImages.beachDockGroup, label: 'Water Sports' },
          { src: publicImages.golfSwingOcean, label: 'Golf' },
          { src: publicImages.beachJumpFun, label: 'Island Fun' },
          { src: publicImages.dinnerBeachEvening, label: 'Island Dining' },
          { src: publicImages.islandGolfCourse, label: 'The Course' },
          { src: publicImages.islandDog, label: 'Island Life' },
          { src: publicImages.bransonCourtsideMic, label: 'Courtside' },
          { src: publicImages.singerGuitarStage, label: 'Performances' },
          { src: publicImages.trophyCeremonyCourt, label: 'Champions' },
          { src: publicImages.dinnerWidePalms, label: 'Dining' },
        ];
        return (
          <div
            className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
            onClick={() => setActivityLightbox(null)}
          >
            <button
              className="absolute top-6 right-6 text-white/70 hover:text-white text-4xl font-light transition-colors z-10"
              onClick={() => setActivityLightbox(null)}
              aria-label="Close lightbox"
            >
              &times;
            </button>
            <button
              className="absolute left-4 top-1/2 -translate-y-1/2 text-white/60 hover:text-white text-5xl font-light transition-colors z-10"
              onClick={(e) => { e.stopPropagation(); setActivityLightbox((activityLightbox - 1 + allActivityImages.length) % allActivityImages.length); }}
              aria-label="Previous image"
            >
              &#8249;
            </button>
            <div className="flex flex-col items-center gap-4" onClick={(e) => e.stopPropagation()}>
              <img
                src={allActivityImages[activityLightbox].src}
                alt={allActivityImages[activityLightbox].label}
                className="max-w-full max-h-[80vh] rounded-lg object-contain"
              />
              <div className="text-center">
                <p className="font-display text-xl text-white">{allActivityImages[activityLightbox].label}</p>
                <p className="font-body text-white/50 text-sm mt-1">{activityLightbox + 1} / {allActivityImages.length}</p>
              </div>
            </div>
            <button
              className="absolute right-4 top-1/2 -translate-y-1/2 text-white/60 hover:text-white text-5xl font-light transition-colors z-10"
              onClick={(e) => { e.stopPropagation(); setActivityLightbox((activityLightbox + 1) % allActivityImages.length); }}
              aria-label="Next image"
            >
              &#8250;
            </button>
          </div>
        );
      })()}

      <section className="py-24 lg:py-32 bg-stone-100">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <p className="font-body text-emerald-800 text-sm tracking-[0.2em] uppercase mb-8">Accommodations</p>
          <div className="grid md:grid-cols-2 gap-12">
            <div className="min-h-0">
              <div className="aspect-[4/3] max-h-[420px] w-full rounded-2xl overflow-hidden mb-6 bg-stone-200 shrink-0">
                <img src={publicImages.necker} alt="Necker Island" loading="lazy" decoding="async" className="block w-full h-full object-cover min-h-0" />
              </div>
              <h3 className="font-display text-2xl text-stone-900 mb-4">Necker Island</h3>
              <p className="font-body text-stone-600 leading-relaxed">Necker Island is a 74-acre private island owned by Sir Richard Branson, with turquoise Caribbean waters, coral reefs, and white sandy beaches. The island features the iconic Great House, multiple Balinese-style villas, championship tennis courts, and endless activities. All tennis, meals, dinners, and parties take place on Necker Island.</p>
            </div>
            <div className="min-h-0">
              <div className="aspect-[4/3] max-h-[420px] w-full rounded-2xl overflow-hidden mb-6 bg-stone-200 shrink-0">
                <img src={publicImages.moskito} alt="Moskito Island - The Branson Beach Estate" loading="lazy" decoding="async" className="block w-full h-full object-cover min-h-0" />
              </div>
              <h3 className="font-display text-2xl text-stone-900 mb-4">The Branson Beach Estate on Moskito Island</h3>
              <p className="font-body text-stone-600 leading-relaxed">Moskito Island is Branson's neighboring private island, home to The Branson Beach Estate. The property offers stunning accommodation with private pools, ocean views, and the same level of luxury you'd expect—just a 5–7 minute boat ride from Necker Island.</p>
            </div>
          </div>
        </div>
      </section>

      {/* PAST TALENT */}
      <section id="artists" className="py-24 lg:py-40 bg-stone-900 text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <p className="font-body text-stone-400 text-sm tracking-[0.2em] uppercase mb-6">Past Necker Cup Talent</p>
          <h2 className="font-display text-3xl md:text-4xl text-white mb-10">Past Tennis Legends & Pros</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 mb-16">
            {([
              { name: 'Novak Djokovic', image: publicImages.novak },
              { name: 'Rafael Nadal', image: publicImages.rafa },
              { name: 'Bjorn Borg', image: publicImages.borg },
              { name: 'John McEnroe', image: publicImages.johnmcenroe },
              { name: 'Rod Laver', image: publicImages.rodlaver },
              { name: 'Caroline Wozniacki', image: publicImages.carolinewozniacki },
              { name: 'Juan Martin Del Potro', image: publicImages.juandelpotro },
              { name: 'Dominic Thiem', image: publicImages.dominicthiem },
              { name: 'Martina Navratilova', image: publicImages.martina },

              { name: 'Mike Bryan', image: publicImages.mikebryan },
              { name: 'Stefan Edberg', image: publicImages.stefanedberg },
              { name: 'Boris Becker', image: publicImages.borisbecker },
              { name: 'Tommy Haas', image: publicImages.tommyhaas },
              { name: 'Brad Gilbert', image: publicImages.bradgilbert },
              { name: 'Donald Young', image: publicImages.donaldyoung },
              { name: 'Vasek Pospisil', image: publicImages.vasek },
              { name: 'Kim Clijsters', image: publicImages.kim },

              { name: 'Eugenie Bouchard', image: publicImages.bouchard },
              { name: 'Kevin Anderson', image: publicImages.kevinanderson },
              { name: 'Grigor Dimitrov', image: publicImages.grigordimitrov },
            ] as { name: string; image?: string }[]).map((pro) => (
              <div key={pro.name} className="group relative rounded-xl overflow-hidden border border-white/20 hover:border-emerald-400/50 transition-all duration-300 aspect-square">
                {pro.image ? (
                  <>
                    <img src={pro.image} alt={pro.name} loading="lazy" decoding="async" className="absolute inset-0 w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 p-4 text-center">
                      <span className="font-body text-white font-medium text-sm leading-tight">{pro.name}</span>
                    </div>
                  </>
                ) : (
                  <div className="flex items-center justify-center h-full bg-white/10 p-4 text-center">
                    <span className="font-body text-white font-medium text-sm leading-tight">{pro.name}</span>
                  </div>
                )}
              </div>
            ))}
          </div>
          <h2 className="font-display text-3xl md:text-4xl text-white mb-10">Past Musicians & Celebrities</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {([
              { name: 'Andrea Bocelli', image: publicImages.andreabocelli },
              { name: 'Kenny Chesney', image: publicImages.kennychesney },
              { name: 'Florida Georgia Line', image: publicImages.floridageorgialine },
              { name: 'Pitbull', image: publicImages.pitbull },
              { name: 'Jamie Foxx', image: publicImages.jamiefoxx },
              { name: 'Jimmy Buffett', image: publicImages.jimmybuffett },
              { name: 'Darius Rucker', image: publicImages.dariusrucker },
              { name: 'Jewel', image: publicImages.jewel },
              { name: 'Redfoo (LMFAO)', image: publicImages.redfoo },
              { name: 'Sean Paul', image: publicImages.seanpaul },
              { name: 'Kate Upton', image: publicImages.kateupton },
              { name: 'Chevy Chase', image: publicImages.chevychase },
              { name: 'Kevin Costner', image: publicImages.kevincostner },
            ] as { name: string; image?: string }[]).map((artist) => (
              <div key={artist.name} className="group relative rounded-xl overflow-hidden border border-white/20 hover:border-emerald-400/50 transition-all duration-300 aspect-square">
                {artist.image ? (
                  <>
                    <img src={artist.image} alt={artist.name} loading="lazy" decoding="async" className="absolute inset-0 w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 p-4 text-center">
                      <span className="font-body text-white font-medium text-sm leading-tight">{artist.name}</span>
                    </div>
                  </>
                ) : (
                  <div className="flex items-center justify-center h-full bg-white/10 p-4 text-center">
                    <span className="font-body text-white font-medium text-sm leading-tight">{artist.name}</span>
                  </div>
                )}
              </div>
            ))}
          </div>
          <p className="font-body text-stone-400 text-sm mt-10">
            For the full list with details, visit <Link to="/talent" className="text-emerald-400 hover:text-emerald-300 underline">Talent</Link> or <a href="https://premierlive.com" target="_blank" rel="noopener noreferrer" className="text-emerald-400 hover:text-emerald-300 underline">premierlive.com</a>
          </p>

          {/* PAST GOLF PROS */}
          <div className="mt-16 pt-16 border-t border-white/20">
            <p className="font-body text-stone-400 text-sm tracking-[0.2em] uppercase mb-4">Past Necker Cup Talent</p>
            <h2 className="font-display text-3xl md:text-4xl text-white mb-10">Past Golf Pros</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
              {([
                { name: 'Greg Norman', image: publicImages.gregnorman },
                { name: 'Sir Nick Faldo', image: publicImages.nickfaldo },
                { name: 'Bryson DeChambeau', image: publicImages.brysondechambeau },
                { name: 'Matt Kuchar', image: publicImages.mattkuchar },
                { name: 'Tommy Fleetwood', image: publicImages.tommyfleetwood },
                { name: 'Sam Burns', image: publicImages.samburns },
              ] as { name: string; image?: string }[]).map((pro) => (
                <div key={pro.name} className="group relative rounded-xl overflow-hidden border border-white/20 hover:border-emerald-400/50 transition-all duration-300 aspect-square">
                  {pro.image ? (
                    <>
                      <img src={pro.image} alt={pro.name} loading="lazy" decoding="async" className="absolute inset-0 w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                      <div className="absolute bottom-0 left-0 right-0 p-4 text-center">
                        <span className="font-body text-white font-medium text-sm leading-tight">{pro.name}</span>
                      </div>
                    </>
                  ) : (
                    <div className="flex items-center justify-center h-full bg-white/10 p-4 text-center">
                      <span className="font-body text-white font-medium text-sm leading-tight">{pro.name}</span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 lg:py-32 bg-stone-100">
        <div className="max-w-4xl mx-auto px-6 lg:px-12 text-center">
          <blockquote className="font-display text-2xl md:text-3xl lg:text-4xl text-stone-900 leading-[1.2] mb-8">"So much fun, so relaxed. We are here for a good reason and I think the people who are here are all passionate about tennis, sports and young people going into sports."</blockquote>
          <p className="font-body text-stone-600 font-medium">Caroline Wozniacki</p><p className="font-body text-stone-500 text-sm">Necker Cup Two Time Pro</p>
        </div>
      </section>

      <section id="gallery" className="py-24 lg:py-32 bg-stone-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="text-center mb-16"><p className="font-body text-emerald-800 text-sm tracking-[0.2em] uppercase mb-4">Gallery</p><h2 className="font-display text-4xl md:text-5xl text-stone-900">A Glimpse of <span className="italic">Paradise</span></h2></div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 lg:gap-6">
            {galleryImages.map((img, i) => (
              <div key={i} className={`relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 group ${i === 0 || i === 3 ? 'md:row-span-2' : ''}`}>
                <div className="w-full h-full bg-cover bg-center aspect-square md:aspect-auto min-h-[200px] md:min-h-[300px] group-hover:scale-110 transition-transform duration-700" style={{ backgroundImage: `url('${img}')` }} />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 lg:py-32 bg-white">
        <div className="max-w-4xl mx-auto px-6 lg:px-12 text-center">
          <div className="w-16 h-px bg-emerald-800 mx-auto mb-12" />
          <blockquote className="font-display text-3xl md:text-4xl lg:text-5xl text-stone-900 leading-[1.2] mb-10">"Hall of fame tennis legends, current stars, and a wonderful group of amateurs playing our favourite sport in the most <span className="italic text-emerald-800">perfect setting</span>. It really is tennis paradise."</blockquote>
          <div className="flex items-center justify-center gap-4"><div className="w-px h-12 bg-stone-200" /><div className="text-left"><p className="font-body text-stone-900 font-medium">Sir Richard Branson</p><p className="font-body text-stone-500 text-sm">Founder, Necker Cup</p></div></div>
        </div>
      </section>

      <section id="sponsors" className="py-24 lg:py-32 bg-stone-100">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="text-center mb-16"><p className="font-body text-emerald-800 text-sm tracking-[0.2em] uppercase mb-4">Partners</p><h2 className="font-display text-4xl md:text-5xl text-stone-900 mb-4">In Partnership with <span className="italic">Excellence</span></h2><p className="font-body text-stone-600 max-w-2xl mx-auto">The Necker Cup is proudly supported by world-class brands that share our commitment to exceptional experiences.</p></div>
          <div className="mb-16"><p className="font-body text-stone-400 text-xs tracking-[0.25em] uppercase text-center mb-8">Presenting Partners</p><div className="flex flex-wrap justify-center items-center gap-12 lg:gap-20">{sponsors.presenting.map(sp => <div key={sp} className="group relative bg-white rounded-2xl px-12 py-8 shadow-md hover:shadow-xl transition-all duration-300 hover:scale-105"><p className="font-display text-2xl md:text-3xl text-stone-800 group-hover:text-emerald-800 transition-colors">{sp}</p></div>)}</div></div>
          <div className="mb-16"><p className="font-body text-stone-400 text-xs tracking-[0.25em] uppercase text-center mb-8">Premier Partners</p><div className="grid grid-cols-2 md:grid-cols-4 gap-6 lg:gap-8">{sponsors.premier.map(sp => <div key={sp} className="group relative bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-all duration-300 flex items-center justify-center hover:scale-105"><p className="font-display text-lg md:text-xl text-stone-700 group-hover:text-emerald-800 transition-colors text-center">{sp}</p></div>)}</div></div>
          <div><p className="font-body text-stone-400 text-xs tracking-[0.25em] uppercase text-center mb-8">Event Partners</p><div className="flex flex-wrap justify-center items-center gap-8 lg:gap-12">{sponsors.partners.map(sp => <div key={sp} className="group relative"><p className="font-body text-sm md:text-base text-stone-500 group-hover:text-emerald-800 transition-colors">{sp}</p></div>)}</div></div>
          <div className="text-center mt-16 pt-12 border-t border-stone-200"><p className="font-body text-stone-600 mb-4">Interested in partnering with the Necker Cup?</p><Link to="/sponsorship" className="font-body bg-emerald-800 text-white px-8 py-4 rounded-full font-medium hover:bg-emerald-900 transition-all hover:shadow-lg hover:scale-105 inline-block">View Partnership Opportunities</Link></div>
        </div>
      </section>

      <section className="py-24 bg-gradient-to-br from-emerald-900 to-teal-800 text-white">
        <div className="max-w-4xl mx-auto px-6 lg:px-12 text-center">
          <h2 className="font-display text-4xl md:text-5xl mb-6">Join Us at the 2026 Necker Cup</h2>
          <p className="font-body text-white/80 text-lg mb-10">November 29 – December 4, 2026 · Necker Island, BVI</p>
          <button onClick={openForm} className="font-body bg-white text-stone-900 px-10 py-4 rounded-full font-medium hover:bg-stone-100 transition-all duration-300 hover:shadow-2xl hover:scale-105">Reserve Your Spot Now</button>
        </div>
      </section>


    </div>
  );
}
