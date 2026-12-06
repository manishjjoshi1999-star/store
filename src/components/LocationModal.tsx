import React, { useState } from 'react';
import { Crosshair, MapPin, Search, CheckCircle2, Zap, X } from 'lucide-react';
import { SavedAddress, SavedLocation } from '../types';
import {
  computeServiceability,
  detectCurrentLocation,
  lookupPincode,
  searchLocationByArea,
} from '../services/locationService';

const POPULAR_CITIES: SavedLocation[] = [
  { pin: '110045', city: 'New Delhi', district: 'South West Delhi', state: 'Delhi', area: 'Dwarka', serviceable: true, etaDays: 2, minutesAvailable: true, source: 'pincode' },
  { pin: '400001', city: 'Mumbai', district: 'Mumbai', state: 'Maharashtra', area: 'Fort', serviceable: true, etaDays: 2, minutesAvailable: true, source: 'pincode' },
  { pin: '560001', city: 'Bengaluru', district: 'Bengaluru Urban', state: 'Karnataka', area: 'MG Road', serviceable: true, etaDays: 2, minutesAvailable: true, source: 'pincode' },
  { pin: '500001', city: 'Hyderabad', district: 'Hyderabad', state: 'Telangana', area: 'Abids', serviceable: true, etaDays: 2, minutesAvailable: true, source: 'pincode' },
  { pin: '600001', city: 'Chennai', district: 'Chennai', state: 'Tamil Nadu', area: 'Parrys', serviceable: true, etaDays: 2, minutesAvailable: true, source: 'pincode' },
  { pin: '700001', city: 'Kolkata', district: 'Kolkata', state: 'West Bengal', area: 'BBD Bagh', serviceable: true, etaDays: 2, minutesAvailable: true, source: 'pincode' },
  { pin: '411001', city: 'Pune', district: 'Pune', state: 'Maharashtra', area: 'Camp', serviceable: true, etaDays: 2, minutesAvailable: true, source: 'pincode' },
  { pin: '302001', city: 'Jaipur', district: 'Jaipur', state: 'Rajasthan', area: 'MI Road', serviceable: true, etaDays: 3, minutesAvailable: false, source: 'pincode' },
];

interface LocationModalProps {
  open: boolean;
  currentLocation: SavedLocation;
  savedAddresses?: SavedAddress[];
  onClose: () => void;
  onSelectLocation: (loc: SavedLocation) => void;
}

export const LocationModal: React.FC<LocationModalProps> = ({
  open,
  currentLocation,
  savedAddresses = [],
  onClose,
  onSelectLocation,
}) => {
  const [pinInput, setPinInput] = useState(currentLocation.pin || '');
  const [areaQuery, setAreaQuery] = useState('');
  const [areaResults, setAreaResults] = useState<SavedLocation[]>([]);
  const [loadingPin, setLoadingPin] = useState(false);
  const [loadingGps, setLoadingGps] = useState(false);
  const [loadingSearch, setLoadingSearch] = useState(false);
  const [error, setError] = useState('');

  if (!open) return null;

  const handlePinCheck = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoadingPin(true);
    try {
      const loc = await lookupPincode(pinInput);
      onSelectLocation(loc);
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Invalid pincode');
    } finally {
      setLoadingPin(false);
    }
  };

  const handleGpsDetect = async () => {
    setError('');
    setLoadingGps(true);
    try {
      const loc = await detectCurrentLocation();
      onSelectLocation(loc);
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to detect GPS location.');
    } finally {
      setLoadingGps(false);
    }
  };

  const handleAreaSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (areaQuery.trim().length < 2) {
      setError('Enter at least 2 characters of a city or locality name.');
      return;
    }
    setLoadingSearch(true);
    try {
      const results = await searchLocationByArea(areaQuery);
      setAreaResults(results);
      if (results.length === 0) {
        setError(`No Indian postal hubs matched "${areaQuery}". Try a nearby city or 6-digit pincode.`);
      }
    } catch {
      setError('Could not search post offices right now.');
    } finally {
      setLoadingSearch(false);
    }
  };

  const applySavedAddr = (addr: SavedAddress) => {
    const svc = computeServiceability(addr.pin);
    onSelectLocation({
      pin: addr.pin,
      city: addr.city,
      district: addr.city,
      state: addr.state,
      area: addr.line.slice(0, 32),
      serviceable: svc.serviceable,
      etaDays: svc.etaDays,
      minutesAvailable: svc.minutesAvailable,
      source: 'pincode',
    });
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-box" style={{ maxWidth: 560 }} onClick={(e) => e.stopPropagation()}>
        <button className="modal-x" onClick={onClose} aria-label="Close">
          <X size={15} style={{ margin: '0 auto' }} />
        </button>

        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6 }}>
          <MapPin size={22} color="#2874f0" />
          <h2 style={{ margin: 0, fontSize: 19, fontWeight: 700 }}>Choose Delivery Location</h2>
        </div>
        <p style={{ margin: '0 0 14px', color: '#666', fontSize: 13 }}>
          Specify your Indian pincode or detect GPS to see exact delivery speed, Minutes eligibility, and stock availability.
        </p>

        {/* Current Selected Hub Banner */}
        <div
          style={{
            background: '#f2f7ff',
            border: '1px solid #c5d9fc',
            borderRadius: 8,
            padding: '10px 14px',
            marginBottom: 14,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: 8,
          }}
        >
          <div style={{ fontSize: 13 }}>
            <div style={{ fontWeight: 700, color: '#172b4d' }}>
              Active: {currentLocation.area ? `${currentLocation.area}, ` : ''}
              {currentLocation.city}, {currentLocation.state} — {currentLocation.pin}
            </div>
            <div style={{ fontSize: 12, color: '#388e3c', marginTop: 2, display: 'flex', alignItems: 'center', gap: 8 }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                <CheckCircle2 size={13} /> Express Delivery in {currentLocation.etaDays} day(s)
              </span>
              {currentLocation.minutesAvailable && (
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 3, color: '#2874f0', fontWeight: 700 }}>
                  <Zap size={13} /> Flipkart Minutes Active
                </span>
              )}
            </div>
          </div>
        </div>

        {/* GPS Auto-Detect */}
        <button
          type="button"
          onClick={handleGpsDetect}
          disabled={loadingGps}
          className="btn-outline"
          style={{
            width: '100%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 8,
            padding: '10px 14px',
            borderColor: '#2874f0',
            color: '#2874f0',
            background: '#f7faff',
            marginBottom: 14,
          }}
        >
          <Crosshair size={16} />
          {loadingGps ? 'Detecting GPS & resolving pincode...' : 'Use My Current GPS Location'}
        </button>

        {/* 6-Digit Pincode Lookup */}
        <form onSubmit={handlePinCheck} style={{ marginBottom: 14 }}>
          <label style={{ display: 'block', fontSize: 12, fontWeight: 700, color: '#555', marginBottom: 5 }}>
            Enter 6-Digit Delivery Pincode
          </label>
          <div style={{ display: 'flex', gap: 8 }}>
            <input
              className="inp"
              value={pinInput}
              onChange={(e) => setPinInput(e.target.value.replace(/\D/g, '').slice(0, 6))}
              placeholder="e.g. 110045, 400001, 560001"
              maxLength={6}
            />
            <button type="submit" className="btn-primary" disabled={loadingPin || pinInput.length !== 6} style={{ whiteSpace: 'nowrap' }}>
              {loadingPin ? 'Checking...' : 'Apply Pincode'}
            </button>
          </div>
        </form>

        {/* City / Area Search */}
        <form onSubmit={handleAreaSearch} style={{ marginBottom: 12 }}>
          <label style={{ display: 'block', fontSize: 12, fontWeight: 700, color: '#555', marginBottom: 5 }}>
            Or Search by City / Area / Locality
          </label>
          <div style={{ display: 'flex', gap: 8 }}>
            <input
              className="inp"
              value={areaQuery}
              onChange={(e) => setAreaQuery(e.target.value)}
              placeholder="Search e.g. Indiranagar, Bandra, Connaught Place, Lucknow"
            />
            <button type="submit" className="btn-outline" disabled={loadingSearch} style={{ display: 'inline-flex', alignItems: 'center', gap: 5, whiteSpace: 'nowrap' }}>
              <Search size={14} /> {loadingSearch ? 'Searching...' : 'Find'}
            </button>
          </div>
        </form>

        {error && (
          <div style={{ background: '#ffebee', color: '#c62828', padding: '8px 12px', borderRadius: 6, fontSize: 12.5, marginBottom: 12 }}>
            {error}
          </div>
        )}

        {/* Search Results */}
        {areaResults.length > 0 && (
          <div style={{ border: '1px solid #e6e8ec', borderRadius: 8, maxHeight: 190, overflowY: 'auto', marginBottom: 14 }}>
            {areaResults.map((res) => (
              <button
                key={res.pin + res.area}
                type="button"
                onClick={() => {
                  onSelectLocation(res);
                  onClose();
                }}
                style={{
                  display: 'flex',
                  width: '100%',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: '9px 12px',
                  border: 'none',
                  borderBottom: '1px solid #f2f4f7',
                  background: '#fff',
                  textAlign: 'left',
                  fontSize: 13,
                }}
              >
                <span>
                  <strong>{res.area}</strong>, {res.city}, {res.state}
                </span>
                <span style={{ color: '#2874f0', fontWeight: 700 }}>{res.pin}</span>
              </button>
            ))}
          </div>
        )}

        {/* Saved User Addresses */}
        {savedAddresses.length > 0 && (
          <div style={{ marginBottom: 14 }}>
            <div style={{ fontSize: 12, fontWeight: 700, color: '#555', marginBottom: 6 }}>Saved Addresses</div>
            <div style={{ display: 'grid', gap: 6 }}>
              {savedAddresses.map((addr) => (
                <button
                  key={addr.id}
                  type="button"
                  onClick={() => applySavedAddr(addr)}
                  style={{
                    textAlign: 'left',
                    padding: '8px 12px',
                    borderRadius: 6,
                    border: '1px solid #e6e8ec',
                    background: '#fafbfd',
                    fontSize: 12.5,
                  }}
                >
                  <strong>{addr.name}</strong> ({addr.pin}) — {addr.line}, {addr.city}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Quick Metro Hubs */}
        <div>
          <div style={{ fontSize: 12, fontWeight: 700, color: '#555', marginBottom: 7 }}>Quick Metro Hubs</div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
            {POPULAR_CITIES.map((loc) => (
              <button
                key={loc.pin}
                type="button"
                className={`upi-chip ${currentLocation.pin === loc.pin ? 'active' : ''}`}
                style={{ margin: 0 }}
                onClick={() => {
                  onSelectLocation(loc);
                  onClose();
                }}
              >
                {loc.city} ({loc.pin})
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
