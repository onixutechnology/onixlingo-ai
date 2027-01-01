import apiClient from '@/lib/apiClient';

interface DashboardCache {
  mapRes: any;
  statsRes: any;
  userRes: any;
  leadRes: any;
  timestamp: number;
}

let globalCache: DashboardCache | null = null;
let activePromise: Promise<DashboardCache> | null = null;

interface TimedEntry<T> {
  data: T;
  timestamp: number;
}

const leaderboardCaches: Record<string, TimedEntry<any>> = {};
const leaderboardPromises: Record<string, Promise<any> | undefined> = {};

const CACHE_DURATION_MS = 1000 * 60 * 5; // 5 minutos de cache

export const fetchDashboardDataCached = async (force = false): Promise<DashboardCache> => {
  const now = Date.now();
  if (!force && globalCache && (now - globalCache.timestamp < CACHE_DURATION_MS)) {
    return globalCache;
  }
  
  if (activePromise && !force) {
    return activePromise;
  }

  activePromise = Promise.allSettled([
    apiClient.get('/progress/map'),
    apiClient.get('/progress/stats'),
    apiClient.get('/users/me'),
    apiClient.get('/progress/leaderboard')
  ]).then((results) => {
    const [mapRes, statsRes, userRes, leadRes] = results.map(r => r.status === 'fulfilled' ? r.value : null);
    
    globalCache = {
      mapRes: mapRes?.data,
      statsRes: statsRes?.data,
      userRes: userRes?.data,
      leadRes: leadRes?.data,
      timestamp: Date.now()
    };
    activePromise = null;
    return globalCache;
  }).catch((e) => {
    activePromise = null;
    throw e;
  });

  return activePromise;
};

const fetchTimedEndpoint = async <T = any>(key: string, endpoint: string, force = false): Promise<T | null> => {
  const now = Date.now();
  const cached = leaderboardCaches[key];
  if (!force && cached && (now - cached.timestamp < CACHE_DURATION_MS)) {
    return cached.data as T;
  }

  const inflight = leaderboardPromises[key];
  if (inflight && !force) {
    return inflight as Promise<T | null>;
  }

  const req = apiClient
    .get(endpoint)
    .then((res) => {
      leaderboardCaches[key] = { data: res.data, timestamp: Date.now() };
      delete leaderboardPromises[key];
      return res.data as T;
    })
    .catch((err) => {
      delete leaderboardPromises[key];
      throw err;
    });

  leaderboardPromises[key] = req;
  return req;
};

export const fetchVocabLeaderboardCached = (limit = 10, force = false) =>
  fetchTimedEndpoint(`vocab_lb_${limit}`, `/progress/vocab-leaderboard?limit=${limit}`, force);

export const fetchChessProgressCached = (force = false) =>
  fetchTimedEndpoint('chess_progress', '/chess/progress', force);

export const fetchChessArenaSummaryCached = (force = false) =>
  fetchTimedEndpoint('chess_arena', '/chess/arena-summary', force);

export const clearDashboardCache = () => {
  globalCache = null;
  activePromise = null;
  for (const key of Object.keys(leaderboardCaches)) {
    delete leaderboardCaches[key];
  }
  for (const key of Object.keys(leaderboardPromises)) {
    delete leaderboardPromises[key];
  }
};

if (typeof window !== 'undefined') {
  window.addEventListener('onix_logout', clearDashboardCache);
  window.addEventListener('onix_login', clearDashboardCache);
}
