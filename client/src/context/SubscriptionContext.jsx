import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { API_BASE_URL } from '../config';
import { useAuth } from './AuthContext';

const SubscriptionContext = createContext();

// Channel names are compared case-insensitively, matching the server.
const sameChannel = (a, b) =>
  String(a || '').trim().toLowerCase() === String(b || '').trim().toLowerCase();

export const SubscriptionProvider = ({ children }) => {
  const { isSignedIn, getToken } = useAuth();
  const [channels, setChannels] = useState([]);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load the signed-in user's channels; clear them when signed out.
  const reload = useCallback(async () => {
    const token = getToken();

    if (!isSignedIn || !token) {
      setChannels([]);
      setIsLoaded(true);
      return;
    }

    try {
      const res = await fetch(`${API_BASE_URL}/api/subscriptions`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      setChannels(data.success ? data.data.map((item) => item.channel) : []);
    } catch {
      setChannels([]);
    } finally {
      setIsLoaded(true);
    }
  }, [isSignedIn, getToken]);

  useEffect(() => { reload(); }, [reload]);

  const isSubscribed = useCallback(
    (channel) => channels.some((item) => sameChannel(item, channel)),
    [channels]
  );

  // Follow / unfollow. Returns { ok, subscribed, count, needsAuth, error }.
  const toggle = useCallback(async (channel) => {
    const token = getToken();

    if (!isSignedIn || !token) return { ok: false, needsAuth: true };

    const subscribed = isSubscribed(channel);

    try {
      const res = await fetch(
        subscribed
          ? `${API_BASE_URL}/api/subscriptions/${encodeURIComponent(channel)}`
          : `${API_BASE_URL}/api/subscriptions`,
        {
          method: subscribed ? 'DELETE' : 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: subscribed ? undefined : JSON.stringify({ channel }),
        }
      );
      const data = await res.json();

      if (!res.ok || !data.success) {
        return { ok: false, error: data.message || 'ተከታተል አልተቻለም።' };
      }

      const canonical = data.data.channel;
      setChannels((prev) =>
        subscribed
          ? prev.filter((item) => !sameChannel(item, channel))
          : prev.some((item) => sameChannel(item, canonical))
            ? prev
            : [canonical, ...prev]
      );

      return { ok: true, subscribed: !subscribed, count: data.data.count };
    } catch {
      return { ok: false, error: 'ችግር አጋጥሟል። እባክዎ እንደገና ይሞክሩ።' };
    }
  }, [isSignedIn, getToken, isSubscribed]);

  const value = { channels, isLoaded, isSubscribed, toggle, reload };

  return <SubscriptionContext.Provider value={value}>{children}</SubscriptionContext.Provider>;
};

export const useSubscriptions = () => {
  const context = useContext(SubscriptionContext);
  if (!context) throw new Error('useSubscriptions must be used within a SubscriptionProvider');
  return context;
};
