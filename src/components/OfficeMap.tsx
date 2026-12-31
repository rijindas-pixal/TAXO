import { useEffect, useRef, useState } from 'react';
import {
  APIProvider,
  AdvancedMarker,
  InfoWindow,
  Map as GoogleMapView,
  Pin,
  useAdvancedMarkerRef,
  useMapsLibrary,
} from '@vis.gl/react-google-maps';
import { ExternalLink, Loader2, MapPin } from 'lucide-react';
import { BUSINESS } from '../data/siteContent';

interface ResolvedOfficePlace {
  lat: number;
  lng: number;
  formattedAddress: string;
  googleMapsURI?: string;
}

function isQuotaError(err: unknown): boolean {
  const message =
    err instanceof Error
      ? err.message
      : typeof err === 'object' && err !== null
        ? JSON.stringify(err)
        : String(err);
  const upper = message.toUpperCase();
  return (
    upper.includes('RESOURCE_EXHAUSTED') ||
    upper.includes('OVER_QUERY_LIMIT') ||
    upper.includes('QUOTA') ||
    upper.includes('429')
  );
}

function OfficeMapInner() {
  const placesLib = useMapsLibrary('places');
  const [markerRef, marker] = useAdvancedMarkerRef();
  const [infoWindowOpen, setInfoWindowOpen] = useState(true);
  const [resolvedPlace, setResolvedPlace] = useState<ResolvedOfficePlace | null>(null);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const inFlightRef = useRef<{ key: string; promise: Promise<void> } | null>(null);
  const lastFetchedKeyRef = useRef<string | null>(null);

  const addressQuery = BUSINESS.fullAddress;

  useEffect(() => {
    if (!placesLib) return;
    if (lastFetchedKeyRef.current === addressQuery) return;
    if (inFlightRef.current?.key === addressQuery) return;

    let cancelled = false;
    setLoading(true);
    setErrorMessage(null);

    const requestPromise = placesLib.Place.searchByText({
      textQuery: addressQuery,
      fields: ['displayName', 'formattedAddress', 'location', 'googleMapsURI'],
      maxResultCount: 1,
      language: 'en-US',
      region: 'us',
    })
      .then((response: {
        places?: Array<{
          location?: { lat: () => number; lng: () => number } | null;
          formattedAddress?: string | null;
          googleMapsURI?: string | null;
        }>;
      }) => {
        if (cancelled) return;
        lastFetchedKeyRef.current = addressQuery;
        const first = response.places?.[0];
        const loc = first?.location;
        if (loc) {
          setResolvedPlace({
            lat: loc.lat(),
            lng: loc.lng(),
            formattedAddress: first.formattedAddress || BUSINESS.fullAddress,
            googleMapsURI: first.googleMapsURI ?? undefined,
          });
        } else {
          setErrorMessage('We could not pinpoint this address on the map right now.');
        }
        setLoading(false);
      })
      .catch((err: unknown) => {
        if (cancelled) return;
        lastFetchedKeyRef.current = addressQuery;
        if (isQuotaError(err)) {
          window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
        }
        setErrorMessage('Interactive map is temporarily unavailable. Use the link below for directions.');
        setLoading(false);
      })
      .finally(() => {
        if (inFlightRef.current?.key === addressQuery) {
          inFlightRef.current = null;
        }
      });

    inFlightRef.current = { key: addressQuery, promise: requestPromise };

    return () => {
      cancelled = true;
    };
  }, [placesLib, addressQuery]);

  if (errorMessage) {
    return (
      <div className="h-[340px] w-full rounded-lg border border-slate-200 bg-navy-50 flex flex-col items-center justify-center p-6 text-center gap-3">
        <MapPin className="w-8 h-8 text-navy-900" aria-hidden="true" />
        <p className="text-sm font-semibold text-navy-900">{BUSINESS.name}</p>
        <p className="text-sm text-slate-600 max-w-xs">{BUSINESS.fullAddress}</p>
        <p className="text-xs text-slate-500 max-w-xs">{errorMessage}</p>
        <a
          href={BUSINESS.mapsSearchUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-1 inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-navy-900 rounded-md hover:bg-navy-800 transition-colors"
        >
          Open in Google Maps
          <ExternalLink className="w-4 h-4" aria-hidden="true" />
        </a>
      </div>
    );
  }

  if (loading || !resolvedPlace) {
    return (
      <div className="h-[340px] w-full rounded-lg border border-slate-200 bg-navy-50 flex flex-col items-center justify-center p-6 text-center gap-2.5">
        <Loader2 className="w-6 h-6 text-navy-900 animate-spin" aria-hidden="true" />
        <p className="text-sm text-slate-600">Loading Houston office location map…</p>
      </div>
    );
  }

  const directionsHref = resolvedPlace.googleMapsURI || BUSINESS.mapsSearchUrl;

  return (
    <div className="relative h-[340px] sm:h-[360px] w-full rounded-lg overflow-hidden border border-slate-200">
      <GoogleMapView
        mapId="DEMO_MAP_ID"
        internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
        defaultCenter={{ lat: resolvedPlace.lat, lng: resolvedPlace.lng }}
        defaultZoom={15}
        gestureHandling="cooperative"
        mapTypeControl={false}
        streetViewControl={false}
        fullscreenControl={true}
        style={{ width: '100%', height: '100%' }}
      >
        <AdvancedMarker
          ref={markerRef}
          position={{ lat: resolvedPlace.lat, lng: resolvedPlace.lng }}
          title={BUSINESS.name}
          onClick={() => setInfoWindowOpen((prev) => !prev)}
        >
          <Pin
            background="#0F2544"
            glyphColor="#FFFFFF"
            borderColor="#B91C1C"
            scale={1.1}
          />
        </AdvancedMarker>

        {infoWindowOpen && marker && (
          <InfoWindow
            anchor={marker}
            onCloseClick={() => setInfoWindowOpen(false)}
          >
            <div className="max-w-[240px] space-y-1.5 text-slate-800 pr-2">
              <p className="font-display font-bold text-sm text-navy-900 leading-snug">
                {BUSINESS.name}
              </p>
              <p className="text-xs text-slate-600 leading-relaxed">
                {resolvedPlace.formattedAddress}
              </p>
              <a
                href={directionsHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 pt-0.5 text-xs font-semibold text-crimson-600 hover:text-crimson-700 underline underline-offset-2"
              >
                Get Directions
                <ExternalLink className="w-3 h-3" aria-hidden="true" />
              </a>
            </div>
          </InfoWindow>
        )}
      </GoogleMapView>
    </div>
  );
}

export function OfficeMap() {
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined;

  if (!apiKey || apiKey === 'MY_GOOGLE_MAPS_API_KEY') {
    return (
      <div className="h-[340px] w-full rounded-lg border border-slate-200 bg-navy-50 flex flex-col items-center justify-center p-6 text-center gap-3">
        <MapPin className="w-8 h-8 text-navy-900" aria-hidden="true" />
        <p className="text-sm font-semibold text-navy-900">{BUSINESS.name}</p>
        <p className="text-sm text-slate-600 max-w-xs">{BUSINESS.fullAddress}</p>
        <a
          href={BUSINESS.mapsSearchUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-1 inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-navy-900 rounded-md hover:bg-navy-800 transition-colors"
        >
          View on Google Maps
          <ExternalLink className="w-4 h-4" aria-hidden="true" />
        </a>
      </div>
    );
  }

  return (
    <APIProvider apiKey={apiKey} language="en" region="US">
      <OfficeMapInner />
    </APIProvider>
  );
}
