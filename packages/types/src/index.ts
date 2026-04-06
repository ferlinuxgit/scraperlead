export type LeadStatus =
  | 'NEW'
  | 'DISCOVERED'
  | 'SCRAPED'
  | 'ENRICHED'
  | 'READY_TO_SEND'
  | 'EMAIL_SENT'
  | 'WAITING_REPLY'
  | 'ENGAGED'
  | 'MANUAL'
  | 'WON'
  | 'LOST';

export type LeadIntent =
  | 'interested'
  | 'question'
  | 'objection'
  | 'not_interested'
  | 'unsubscribe'
  | 'auto_reply';

export type NextAction = 'manual' | 'close_lost' | 'pause_sequence' | 'auto_reply';

export type HealthStatus = {
  service: string;
  status: 'ok' | 'degraded' | 'down';
  timestamp: string;
};

export type LeadSummary = {
  id: string;
  domain: string;
  mainUrl: string;
  source: string;
  score: number;
  status: LeadStatus;
};
