import Redis from 'ioredis';
import { nanoid } from 'nanoid';
import type { StoredAudit } from './types';

const AUDIT_TTL = 30 * 24 * 60 * 60; // 30 days
const CACHE_TTL = 24 * 60 * 60;       // 24 hours
const RATE_TTL = 24 * 60 * 60;        // 24 hours
const MAX_AUDITS_PER_DAY = 3;

let redis: Redis | null = null;

function getRedis(): Redis {
  if (!redis) {
    const url = process.env.REDIS_URL;
    if (!url) throw new Error('REDIS_URL not configured');
    redis = new Redis(url, { maxRetriesPerRequest: 2, lazyConnect: true });
  }
  return redis;
}

/** Check cache by hostname — returns stored audit or null */
export async function getCachedAudit(hostname: string): Promise<StoredAudit | null> {
  const r = getRedis();
  const auditId = await r.get(`audit-cache:${hostname}`);
  if (!auditId) return null;
  return getAuditById(auditId);
}

/** Save audit to Redis, set cache key, return generated ID */
export async function saveAudit(
  data: Omit<StoredAudit, 'id' | 'createdAt'>,
  hostname: string,
): Promise<string> {
  const r = getRedis();
  const id = nanoid(12);
  const stored: StoredAudit = { ...data, id, createdAt: Date.now() };

  await r.set(`audit:${id}`, JSON.stringify(stored), 'EX', AUDIT_TTL);
  await r.set(`audit-cache:${hostname}`, id, 'EX', CACHE_TTL);

  return id;
}

/** Fetch audit by ID */
export async function getAuditById(id: string): Promise<StoredAudit | null> {
  const r = getRedis();
  const raw = await r.get(`audit:${id}`);
  if (!raw) return null;
  return JSON.parse(raw) as StoredAudit;
}

/** Persistent rate limit — returns true if allowed */
export async function checkRateLimitKV(ip: string): Promise<boolean> {
  const r = getRedis();
  const key = `rate:${ip}`;
  const raw = await r.get(key);

  if (!raw) {
    await r.set(key, JSON.stringify({ count: 1 }), 'EX', RATE_TTL);
    return true;
  }

  const entry = JSON.parse(raw) as { count: number };
  if (entry.count >= MAX_AUDITS_PER_DAY) return false;

  entry.count++;
  const ttl = await r.ttl(key);
  await r.set(key, JSON.stringify(entry), 'EX', ttl > 0 ? ttl : RATE_TTL);
  return true;
}
