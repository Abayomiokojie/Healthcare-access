import type { Clinic } from '../types';

export const INITIAL_CLINICS: Clinic[] = [
  { id: 1, name: "Toronto Western Family Health Team", address: "399 Bathurst St, Toronto, ON",  phone: "(416) 603-5888", isAccepting: true,  isSpanish: true,  verifiedCount: 24, lastVerifiedKey: "hoursAgo"  },
  { id: 2, name: "Access Alliance Community Health",  address: "340 College St, Toronto, ON",   phone: "(416) 760-8677", isAccepting: true,  isSpanish: true,  verifiedCount: 45, lastVerifiedKey: "today"     },
  { id: 3, name: "Sherbourne Health Centre",          address: "333 Sherbourne St, Toronto, ON", phone: "(416) 324-4100", isAccepting: false, isSpanish: false, verifiedCount: 18, lastVerifiedKey: "yesterday" },
];
