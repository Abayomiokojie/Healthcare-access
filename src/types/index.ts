export type LastVerifiedKey = 'justNow' | 'hoursAgo' | 'today' | 'yesterday';

export interface Clinic {
  id: number;
  name: string;
  address: string;
  phone: string;
  isAccepting: boolean;
  isSpanish: boolean;
  verifiedCount: number;
  lastVerifiedKey: LastVerifiedKey;
}

export type Lang = 'es' | 'en';

export type T = {
  back: string;
  welcome: string;
  subtitle: string;
  emergency: string;
  find: string;
  guide: string;
  brief: string;
  briefSub: string;
  dir: string;
  dirSub: string;
  aiTitle: string;
  aiPlaceholder: string;
  aiSystem: string;
  aiError: string;
  symptomsLabel: string;
  symptomsPlaceholder: string;
  generateBtn: string;
  summaryTitle: string;
  summarySystem: string;
  summaryError: string;
  navStep1Title: string;
  navStep1Desc: string;
  navStep1Action: string;
  navStep2Title: string;
  navStep2Desc: string;
  navStep2Action: string;
  navStep3Title: string;
  navStep3Desc: string;
  navStep3Action: string;
  edu1Title: string;
  edu1Content: string;
  edu2Title: string;
  edu2Content: string;
  edu3Title: string;
  edu3Content: string;
  filterAll: string;
  filterSpanish: string;
  filterAccepting: string;
  accepting: string;
  verifications: string;
  verifyBtn: string;
  justNow: string;
  hoursAgo: string;
  today: string;
  yesterday: string;
  emergencyTitle: string;
  emergencyDesc: string;
  call911: string;
  helplines: string;
};
