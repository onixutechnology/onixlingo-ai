export async function sendPwaNotification(
  title: string,
  body: string,
  url: string = '/dashboard'
): Promise<boolean> {
  if (typeof window === 'undefined' || !('Notification' in window)) {
    return false;
  }
  if (Notification.permission !== 'granted') {
    return false;
  }

  const options: NotificationOptions & { vibrate?: number[]; data?: { url: string } } = {
    body,
    icon: '/icon-192x192.png',
    badge: '/icon-192x192.png',
    tag: 'onixlingo-reminder',
    data: { url },
  };

  if ('serviceWorker' in navigator) {
    try {
      const registration = await Promise.race([
        navigator.serviceWorker.ready,
        new Promise<null>((resolve) => setTimeout(() => resolve(null), 1500)),
      ]);
      if (registration && 'showNotification' in registration) {
        await registration.showNotification(title, options);
        return true;
      }
    } catch {
      // Fallback below
    }
  }

  try {
    new Notification(title, options);
    return true;
  } catch {
    return false;
  }
}

export async function checkAndFireScheduledReminders(): Promise<void> {
  if (typeof window === 'undefined' || !('Notification' in window)) return;
  if (Notification.permission !== 'granted') return;
  if (localStorage.getItem('practice_reminders_enabled') !== 'true') return;

  let times: string[] = [];
  try {
    const raw = localStorage.getItem('practice_reminders_times');
    times = raw ? JSON.parse(raw) : [];
  } catch {
    return;
  }
  if (!Array.isArray(times) || times.length === 0) return;

  const now = new Date();
  const hh = String(now.getHours()).padStart(2, '0');
  const mm = String(now.getMinutes()).padStart(2, '0');
  const currentHHMM = `${hh}:${mm}`;
  const todayKey = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;

  if (!times.includes(currentHHMM)) return;

  const firedStorageKey = `practice_reminder_fired_${currentHHMM}`;
  if (localStorage.getItem(firedStorageKey) === todayKey) return;

  const sent = await sendPwaNotification(
    'OnixLingo · Hora de practicar',
    'Mantén activa tu racha y no pierdas tu XP diario.',
    '/dashboard'
  );
  if (sent) {
    localStorage.setItem(firedStorageKey, todayKey);
  }
}
