import { SavedLocation } from '../types';

const METRO_PREFIXES = ['11', '40', '56', '60', '70', '50', '41', '38', '12', '20'];

export function computeServiceability(pin: string): {
  etaDays: number;
  minutesAvailable: boolean;
  serviceable: boolean;
} {
  const clean = pin.replace(/\D/g, '').slice(0, 6);
  const firstTwo = clean.slice(0, 2);
  const isMetro = METRO_PREFIXES.includes(firstTwo);
  const isSpecial = ['1', '2', '3', '4', '5', '6', '7', '8'].includes(clean[0] || '');
  return {
    serviceable: /^\d{6}$/.test(clean) && isSpecial,
    etaDays: isMetro ? 2 : 4,
    minutesAvailable: isMetro,
  };
}

export async function lookupPincode(pin: string): Promise<SavedLocation> {
  const clean = pin.replace(/\D/g, '').slice(0, 6);
  if (!/^\d{6}$/.test(clean)) {
    throw new Error('Please enter a valid 6-digit Indian pincode.');
  }
  const resp = await fetch(`https://api.postalpincode.in/pincode/${clean}`);
  if (!resp.ok) {
    throw new Error('Unable to reach pincode service right now.');
  }
  const data = await resp.json();
  const entry = Array.isArray(data) ? data[0] : null;
  if (!entry || entry.Status !== 'Success' || !Array.isArray(entry.PostOffice) || entry.PostOffice.length === 0) {
    throw new Error(`No delivery hub found for pincode ${clean}. Please check and try again.`);
  }
  const po = entry.PostOffice[0];
  const svc = computeServiceability(clean);
  return {
    pin: clean,
    city: po.Block && po.Block !== 'NA' ? po.Block : po.District,
    district: po.District || po.Division || '',
    state: po.State || 'India',
    area: po.Name || po.District || '',
    serviceable: svc.serviceable,
    etaDays: svc.etaDays,
    minutesAvailable: svc.minutesAvailable,
    source: 'pincode',
  };
}

export async function searchLocationByArea(query: string): Promise<SavedLocation[]> {
  const q = query.trim();
  if (q.length < 2) return [];
  const resp = await fetch(`https://api.postalpincode.in/postoffice/${encodeURIComponent(q)}`);
  if (!resp.ok) return [];
  const data = await resp.json();
  const entry = Array.isArray(data) ? data[0] : null;
  if (!entry || entry.Status !== 'Success' || !Array.isArray(entry.PostOffice)) return [];
  const seen = new Set<string>();
  const out: SavedLocation[] = [];
  for (const po of entry.PostOffice) {
    if (!po.Pincode || seen.has(po.Pincode)) continue;
    seen.add(po.Pincode);
    const svc = computeServiceability(po.Pincode);
    out.push({
      pin: po.Pincode,
      city: po.Block && po.Block !== 'NA' ? po.Block : po.District,
      district: po.District || '',
      state: po.State || 'India',
      area: po.Name || po.District || '',
      serviceable: svc.serviceable,
      etaDays: svc.etaDays,
      minutesAvailable: svc.minutesAvailable,
      source: 'search',
    });
    if (out.length >= 12) break;
  }
  return out;
}

export async function autoDetectIpLocation(): Promise<SavedLocation | null> {
  const tryEndpoint = async (url: string): Promise<{ pin?: string; city?: string; region?: string; country?: string } | null> => {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 4500);
    try {
      const resp = await fetch(url, { signal: ctrl.signal, headers: { Accept: 'application/json' } });
      if (!resp.ok) return null;
      const d = await resp.json();
      if (d && d.success === false) return null;
      return {
        pin: d.postal ? String(d.postal).replace(/\D/g, '').slice(0, 6) : '',
        city: d.city || '',
        region: d.region || '',
        country: d.country_code || d.country || '',
      };
    } catch {
      return null;
    } finally {
      clearTimeout(timer);
    }
  };

  const info =
    (await tryEndpoint('https://ipwho.is/')) ||
    (await tryEndpoint('https://ipapi.co/json/'));
  if (!info) return null;

  const isIndia = !info.country || info.country.toUpperCase() === 'IN' || info.country.toLowerCase() === 'india';
  if (!isIndia) return null;

  if (info.pin && /^\d{6}$/.test(info.pin)) {
    try {
      const verified = await lookupPincode(info.pin);
      return { ...verified, source: 'gps' };
    } catch {
      // continue to city match
    }
  }

  if (info.city) {
    try {
      const matches = await searchLocationByArea(info.city);
      if (matches.length > 0) {
        return { ...matches[0], source: 'gps' };
      }
    } catch {
      // ignore
    }
  }
  return null;
}

export async function detectCurrentLocation(): Promise<SavedLocation> {
  if (typeof navigator !== 'undefined' && navigator.geolocation) {
    try {
      const coords = await new Promise<GeolocationCoordinates>((resolve, reject) => {
        navigator.geolocation.getCurrentPosition(
          (pos) => resolve(pos.coords),
          (err) => reject(err),
          { enableHighAccuracy: true, timeout: 9000, maximumAge: 60000 }
        );
      });

      const url = `https://nominatim.openstreetmap.org/reverse?format=json&lat=${coords.latitude}&lon=${coords.longitude}&addressdetails=1`;
      const resp = await fetch(url, { headers: { Accept: 'application/json' } });
      if (resp.ok) {
        const data = await resp.json();
        const addr = data?.address || {};
        const rawPin = String(addr.postcode || '').replace(/\D/g, '').slice(0, 6);
        const city = addr.city || addr.town || addr.village || addr.state_district || addr.county || 'India';
        const state = addr.state || 'India';
        const area = addr.suburb || addr.neighbourhood || addr.road || city;

        if (/^\d{6}$/.test(rawPin)) {
          try {
            const verified = await lookupPincode(rawPin);
            return { ...verified, area: area || verified.area, source: 'gps' };
          } catch {
            const svc = computeServiceability(rawPin);
            return {
              pin: rawPin,
              city,
              district: addr.state_district || city,
              state,
              area,
              serviceable: svc.serviceable,
              etaDays: svc.etaDays,
              minutesAvailable: svc.minutesAvailable,
              source: 'gps',
            };
          }
        }

        const matches = await searchLocationByArea(city);
        if (matches.length > 0) {
          return { ...matches[0], area: area || matches[0].area, source: 'gps' };
        }
      }
    } catch {
      // GPS denied or blocked on non-HTTPS origin; fall back to IP detection below
    }
  }

  const ipLoc = await autoDetectIpLocation();
  if (ipLoc) return ipLoc;

  throw new Error('Could not auto-detect location. Please enter your 6-digit pincode or city name.');
}
