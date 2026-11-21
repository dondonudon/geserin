'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { resolveServiceIntent, SERVICE_INTENTS, type ServiceIntent } from '@/config/hero-intents';
import type { PropertyType, RouteType } from '@/config/pricing';
import type { Dictionary } from '@/i18n/types';
import { toDateInputValue } from '@/lib/formatters';
import { trackMicroConversion } from '@/lib/tracking';

interface EstimatorContextValue {
  property: PropertyType;
  route: RouteType;
  addonPacking: boolean;
  addonFurniture: boolean;
  moveDate: string;
  /** Free-text destination, e.g. "Jakarta Selatan". Optional. */
  destination: string;
  /** Optional contact captured on the estimator so the dashboard can follow up. */
  contactName: string;
  contactPhone: string;
  /** Active Search Ads message-match, `null` for organic traffic. */
  intent: ServiceIntent | null;
  minDate: string;
  setProperty: (property: PropertyType, options?: { track?: boolean }) => void;
  setRoute: (route: RouteType) => void;
  setAddonPacking: (enabled: boolean) => void;
  setAddonFurniture: (enabled: boolean) => void;
  setMoveDate: (value: string) => void;
  setDestination: (value: string) => void;
  setContactName: (value: string) => void;
  setContactPhone: (value: string) => void;
  /** Package card CTA: select the tier, track it, then scroll to #simulasi. */
  selectPackage: (property: PropertyType) => void;
}

const EstimatorContext = createContext<EstimatorContextValue | null>(null);

function prefersReducedMotion(): boolean {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function EstimatorProvider({
  dict,
  children,
}: {
  dict: Dictionary;
  children: ReactNode;
}) {
  const [property, setPropertyState] = useState<PropertyType>('rumah1');
  const [route, setRouteState] = useState<RouteType>('dalam_kota');
  const [addonPacking, setAddonPackingState] = useState(true);
  const [addonFurniture, setAddonFurnitureState] = useState(false);
  const [moveDate, setMoveDateState] = useState('');
  const [destination, setDestinationState] = useState('');
  const [contactName, setContactNameState] = useState('');
  const [contactPhone, setContactPhoneState] = useState('');
  const [minDate, setMinDate] = useState('');
  const [intent, setIntent] = useState<ServiceIntent | null>(null);

  // Client-only boot: URL intent, date bounds and the default moving date.
  // Kept in an effect so the statically rendered HTML stays deterministic —
  // reading window.location or "today" during render would break hydration.
  /* eslint-disable react-hooks/set-state-in-effect -- intentional post-hydration boot */
  useEffect(() => {
    const today = new Date();
    setMinDate(toDateInputValue(today));

    const defaultDate = new Date(today);
    defaultDate.setDate(defaultDate.getDate() + 3);
    setMoveDateState(toDateInputValue(defaultDate));

    const resolved = resolveServiceIntent(
      new URLSearchParams(window.location.search).get('layanan'),
    );
    if (resolved) {
      setIntent(resolved);
      setPropertyState(SERVICE_INTENTS[resolved].property);
    }
  }, []);
  /* eslint-enable react-hooks/set-state-in-effect */

  const setProperty = useCallback((next: PropertyType, options?: { track?: boolean }) => {
    setPropertyState(next);
    if (options?.track) {
      trackMicroConversion('calculator_interact', {
        property_type: next,
        field: 'property',
      });
    }
  }, []);

  const setRoute = useCallback((next: RouteType) => {
    setRouteState(next);
    trackMicroConversion('calculator_interact', { route: next, field: 'route' });
  }, []);

  const setAddonPacking = useCallback((enabled: boolean) => {
    setAddonPackingState(enabled);
    trackMicroConversion('calculator_interact', { addon_packing: enabled });
  }, []);

  const setAddonFurniture = useCallback((enabled: boolean) => {
    setAddonFurnitureState(enabled);
    trackMicroConversion('calculator_interact', { addon_furniture: enabled });
  }, []);

  const setMoveDate = useCallback((value: string) => {
    setMoveDateState(value);
  }, []);

  const setDestination = useCallback((value: string) => {
    setDestinationState(value.slice(0, 80));
  }, []);

  const setContactName = useCallback((value: string) => {
    setContactNameState(value.slice(0, 80));
  }, []);

  const setContactPhone = useCallback((value: string) => {
    setContactPhoneState(value.slice(0, 20));
  }, []);

  const selectPackage = useCallback(
    (next: PropertyType) => {
      setPropertyState(next);
      trackMicroConversion('package_select', {
        property_type: next,
        fleet: dict.estimator.properties[next].fleet,
        locale: dict.locale,
      });

      const target = document.getElementById('simulasi');
      if (target) {
        target.scrollIntoView({
          behavior: prefersReducedMotion() ? 'auto' : 'smooth',
          block: 'start',
        });
      }
    },
    [dict],
  );

  const value = useMemo<EstimatorContextValue>(
    () => ({
      property,
      route,
      addonPacking,
      addonFurniture,
      moveDate,
      destination,
      contactName,
      contactPhone,
      intent,
      minDate,
      setProperty,
      setRoute,
      setAddonPacking,
      setAddonFurniture,
      setMoveDate,
      setDestination,
      setContactName,
      setContactPhone,
      selectPackage,
    }),
    [
      property,
      route,
      addonPacking,
      addonFurniture,
      moveDate,
      destination,
      contactName,
      contactPhone,
      intent,
      minDate,
      setProperty,
      setRoute,
      setAddonPacking,
      setAddonFurniture,
      setMoveDate,
      setDestination,
      setContactName,
      setContactPhone,
      selectPackage,
    ],
  );

  return <EstimatorContext.Provider value={value}>{children}</EstimatorContext.Provider>;
}

export function useEstimator(): EstimatorContextValue {
  const context = useContext(EstimatorContext);
  if (!context) {
    throw new Error('useEstimator must be used inside <EstimatorProvider>.');
  }
  return context;
}
