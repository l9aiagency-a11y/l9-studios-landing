export interface StoredAudit {
  id: string;
  url: string;
  screenshots: { desktop: string; mobile: string };
  audit: {
    language: string;
    overall: number;
    summary: string;
    categories: { key: string; label: string; score: number; recommendation: string }[];
  };
  createdAt: number;
}
