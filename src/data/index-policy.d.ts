export type GatedServiceFamily =
  | 'atm-pin'
  | 'toll-free-number'
  | 'missed-call'
  | 'balance-enquiry'
  | 'customer-care'
  | 'mini-statement'
  | 'sms-banking'
  | 'net-banking'
  | 'aadhaar-link'
  | 'mobile-number-registration';

export interface FamilyPolicyCounts {
  inventory: number;
  keep: number;
  noindex: number;
}

export interface IndexPolicy {
  measuredWindow: { start: string; end: string };
  criterion: string;
  scopedFamilies: readonly GatedServiceFamily[];
  totals: FamilyPolicyCounts;
  counts: Record<GatedServiceFamily, FamilyPolicyCounts>;
  verifiedGuides: Record<GatedServiceFamily, string[]>;
  keep: Record<GatedServiceFamily, string[]>;
}

export declare const GATED_SERVICE_FAMILIES: readonly GatedServiceFamily[];
export declare const indexPolicy: IndexPolicy;
export declare function normalizePath(urlOrPath: string): string;
export declare function isServiceLeafPath(
  urlOrPath: string,
): { family: GatedServiceFamily; slug: string } | null;
export declare function isPathIndexable(urlOrPath: string): boolean;
export declare function isIndexable(family: GatedServiceFamily | string, slug: string): boolean;
export declare function robotsForPath(urlOrPath: string, explicitNoindex?: boolean): 'index, follow' | 'noindex, follow';
