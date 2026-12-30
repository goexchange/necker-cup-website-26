import { premierLink, usePremier } from '@/app/context/premierHandoff';
import type { EventPackage } from '@/app/data/packages';
import type { RequestType } from '@/app/context/ReservationFormContext';
import {
  earlyBirdAvailable,
  formatPackagePrice,
  getPromoCodeFromUrl,
  isPackageSoldOut,
  packageDisplaySettings,
} from '@/app/data/packages';

type PackageCardFooterProps = {
  pkg: EventPackage;
  onReserve: (packageId: string, requestType: RequestType) => void;
};

export function PackageCardFooter({ pkg, onReserve }: PackageCardFooterProps) {
  const { showPricing, showAvailability } = packageDisplaySettings;
  const soldOut = isPackageSoldOut(pkg);
  const canReserve = !soldOut || Boolean(pkg.nextYearCta);
  const earlyRate = earlyBirdAvailable(getPromoCodeFromUrl()) ? pkg.earlyBird2027 : undefined;

  return (
    <div className="mt-auto space-y-4 border-t border-stone-200 pt-5">
      {showPricing && (
        <div>
          {earlyRate && <p className="text-sm text-stone-600">Early Bird · <s>{formatPackagePrice(pkg.nextYearPrice ?? pkg.price)}</s></p>}
          <p className="font-display text-2xl text-emerald-800">{formatPackagePrice(earlyRate ?? pkg.nextYearPrice ?? pkg.price)}</p>
          <p className="font-body text-stone-400 text-xs tracking-wide uppercase mt-1">Per couple</p>
          {earlyRate ? (
            <p className="font-body text-sm text-stone-700 mt-2">Sign and pay a 50% deposit before January 15, 2027.</p>
          ) : pkg.nextYearPrice !== undefined && <p className="font-body text-sm text-stone-700 mt-2">2027 pricing</p>}
        </div>
      )}

      {showAvailability && (
        <p className="font-body text-sm text-stone-600">
          {soldOut ? 'Accepting 2027 inquiries' : 'Limited availability'}
        </p>
      )}

      <div className="grid gap-2">
        {(['inquiry','reservation'] as const).map(type => {
          if (type === 'reservation' && !canReserve) return null;
          const label = type === 'inquiry' ? 'Inquire' : 'Apply Now';
          const style = 'block text-center font-body w-full px-6 py-3 rounded-full font-medium transition-colors text-sm ' +
            (type === 'inquiry' ? 'border border-emerald-800 text-emerald-800 hover:bg-emerald-50' : 'bg-emerald-800 text-white hover:bg-emerald-700');
          return usePremier
            ? <a key={type} className={style} href={premierLink(pkg.id,type)} onClick={e => e.stopPropagation()}>{label}</a>
            : <button key={type} className={style} type="button" onClick={e => {
                e.stopPropagation();
                onReserve(pkg.id,type);
              }}>{label}</button>;
        })}
      </div>
    </div>
  );
}
