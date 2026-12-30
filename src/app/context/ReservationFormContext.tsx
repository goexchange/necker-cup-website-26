import { premierLink, rememberCampaign, usePremier } from './premierHandoff';
import { createContext, useContext, useState, useLayoutEffect, useCallback, ReactNode } from 'react';
import { useSearchParams } from 'react-router-dom';

export type RequestType = 'inquiry' | 'reservation';

type ReservationFormContextType = {
  isOpen: boolean;
  selectedPackageId: string | null;
  requestType: RequestType;
  openForm: (packageId?: string, requestType?: RequestType) => void;
  closeForm: () => void;
};

const ReservationFormContext = createContext<ReservationFormContextType | null>(null);

function reserveQueryOpensModal(value: string | null): boolean {
  if (!value) return false;
  const v = value.toLowerCase();
  return v === '1' || v === 'true' || v === 'yes';
}

export function ReservationFormProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [requestType, setRequestType] = useState<RequestType>('inquiry');
  const [selectedPackageId, setSelectedPackageId] = useState<string | null>(null);
  const [searchParams, setSearchParams] = useSearchParams();

  // Campaign links open the same form as the package cards. Legacy links
  // default to inquiries. Leave the parameters intact until the guest closes it.
  useLayoutEffect(() => {
    rememberCampaign(searchParams);
    if (reserveQueryOpensModal(searchParams.get('reserve'))) {
      if (usePremier) {
        const type = searchParams.get('requestType') === 'reservation' ? 'reservation' : 'inquiry';
        window.location.replace(premierLink(searchParams.get('package'), type));
        return;
      }
      setRequestType(searchParams.get('requestType') === 'reservation' ? 'reservation' : 'inquiry');
      setSelectedPackageId(searchParams.get('package'));
      setIsOpen(true);
    }
  }, [searchParams]);

  const openForm = useCallback((packageId?: string, type: RequestType = 'inquiry') => {
    if (usePremier) {
      window.location.assign(premierLink(typeof packageId === 'string' ? packageId : null, type));
      return;
    }
    setRequestType(type);
    setSelectedPackageId(packageId ?? null);
    setIsOpen(true);
  }, []);

  const closeForm = useCallback(() => {
    setIsOpen(false);
    setSelectedPackageId(null);
    const next = new URLSearchParams(searchParams);
    let changed = false;
    if (next.has('reserve')) {
      next.delete('reserve');
      next.delete('requestType');
      changed = true;
    }
    if (next.has('package')) {
      next.delete('package');
      changed = true;
    }
    if (changed) {
      setSearchParams(next, { replace: true });
    }
  }, [searchParams, setSearchParams]);

  return (
    <ReservationFormContext.Provider
      value={{
        isOpen,
        selectedPackageId,
        requestType,
        openForm,
        closeForm,
      }}
    >
      {children}
    </ReservationFormContext.Provider>
  );
}

export function useReservationForm() {
  const ctx = useContext(ReservationFormContext);
  if (!ctx) throw new Error('useReservationForm must be used within ReservationFormProvider');
  return ctx;
}
