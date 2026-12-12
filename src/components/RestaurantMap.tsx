import { useState } from 'react';
import {
  APIProvider,
  AdvancedMarker,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
} from '@vis.gl/react-google-maps';
import { ExternalLink, MapPin } from 'lucide-react';
import type { BusinessInfo } from '../types/restaurant';

interface RestaurantMapProps {
  business: BusinessInfo;
  quotaExceeded: boolean;
}

function RestaurantMarker({ business }: { business: BusinessInfo }) {
  const [infoOpen, setInfoOpen] = useState(true);
  const [markerRef, marker] = useAdvancedMarkerRef();

  const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
    business.fullAddress,
  )}`;

  return (
    <>
      <AdvancedMarker
        ref={markerRef}
        position={business.coordinates}
        onClick={() => setInfoOpen((prev) => !prev)}
        title={business.name}
      >
        <Pin background="#D94A38" borderColor="#171717" glyphColor="#FFF8EF" scale={1.15} />
      </AdvancedMarker>

      {infoOpen && marker && (
        <InfoWindow
          anchor={marker}
          maxWidth={240}
          onCloseClick={() => setInfoOpen(false)}
        >
          <div className="p-1 text-[#171717] space-y-1.5">
            <div className="font-semibold text-sm">{business.name}</div>
            <p className="text-xs text-[#525252] leading-snug">{business.fullAddress}</p>
            <a
              href={directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#C23B2A] hover:underline"
            >
              <span>Directions</span>
              <ExternalLink className="w-3 h-3" aria-hidden="true" />
            </a>
          </div>
        </InfoWindow>
      )}
    </>
  );
}

export function RestaurantMap({ business, quotaExceeded }: RestaurantMapProps) {
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined;

  const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
    business.fullAddress,
  )}`;

  if (!apiKey || quotaExceeded) {
    return (
      <div className="h-[340px] sm:h-[400px] w-full rounded-2xl bg-[#FFFFFF] border border-[#171717]/15 flex flex-col items-center justify-center p-6 text-center space-y-3">
        <div className="w-12 h-12 rounded-full bg-[#FFF8EF] border border-[#171717]/10 flex items-center justify-center text-[#D94A38]">
          <MapPin className="w-6 h-6" aria-hidden="true" />
        </div>
        <div className="space-y-1 max-w-sm">
          <h3 className="font-display text-lg font-semibold text-[#171717]">
            {business.name} Location
          </h3>
          <p className="text-sm text-[#525252]">{business.fullAddress}</p>
        </div>
        <a
          href={directionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#171717] text-[#FFFFFF] text-sm font-semibold hover:bg-[#2E2E2E] transition-colors"
        >
          <span>Open in Google Maps</span>
          <ExternalLink className="w-4 h-4 text-[#F4B942]" aria-hidden="true" />
        </a>
      </div>
    );
  }

  return (
    <div className="h-[340px] sm:h-[400px] w-full rounded-2xl overflow-hidden border border-[#171717]/15 bg-[#F4EDE2]">
      <APIProvider apiKey={apiKey} libraries={['marker']}>
        <GoogleMap
          mapId="DEMO_MAP_ID"
          defaultCenter={business.coordinates}
          defaultZoom={15}
          gestureHandling="cooperative"
          internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
          className="w-full h-full"
        >
          <RestaurantMarker business={business} />
        </GoogleMap>
      </APIProvider>
    </div>
  );
}
