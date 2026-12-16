const necker = { src: '/images/necker.jpg', label: 'Necker Island' };
const lodgingPhotos: Record<string, { src: string; label: string }[]> = {
  player_necker: [necker],
  spectator_necker: [necker],
  spectator_moskito: [{ src: '/images/moskito.jpg', label: 'Moskito Island' }],
  spectator_saba_bitter_end: [
    { src: 'https://sabarock.com/img/rooms/room-1.jpg', label: 'Saba Rock' },
    { src: 'https://symphony.cdn.tambourine.com/bitter-end-yacht-club/media/bitterendyachtclub-stay-marinalofts-insidemarinalofts-697a656c86730.jpg', label: 'Bitter End Yacht Club' },
  ],
};

export function PackageLodgingPhotos({ packageId }: { packageId: string }) {
  const photos = lodgingPhotos[packageId];
  if (!photos) return null;

  return (
    <div className={`mb-5 grid items-start gap-2 ${photos.length === 2 ? 'grid-cols-2' : 'grid-cols-1'}`}>
      {photos.map(({ src, label }) => (
        <figure key={label}>
          <img
            src={src}
            alt={label}
            loading="lazy"
            decoding="async"
            className={`w-full rounded-xl object-cover ${photos.length === 2 ? 'aspect-[4/5]' : 'aspect-[8/5]'}`}
          />
          <figcaption className="mt-1 font-body text-xs text-stone-600">{label}</figcaption>
        </figure>
      ))}
    </div>
  );
}
