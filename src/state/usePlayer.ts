import { create } from 'zustand';

/**
 * Local/UI player state (README "State Management").
 * In production, coins/streak/level/badges/claims are server-backed so they
 * survive reinstall and sync across devices.
 */

type AuthMode = 'login' | 'signup';

type PlayerState = {
  authed: boolean;
  authMode: AuthMode;
  stateName: string;
  scratched: boolean;
  claimed: boolean;
  coins: number;
  streak: number;
  level: number;

  login: () => void;
  logout: () => void;
  setAuthMode: (mode: AuthMode) => void;
  setStateName: (name: string) => void;
  /** Daily check-in. Idempotent: +250 coins, flips today's dot. */
  claim: () => void;
  /** Top Bet reveal. Idempotent: +50 coins, shows the REVEALED pill. */
  reveal: () => void;
};

export const usePlayer = create<PlayerState>((set) => ({
  authed: false,
  authMode: 'login',
  stateName: 'Texas',
  scratched: false,
  claimed: false,
  coins: 2450,
  streak: 12,
  level: 7,

  login: () => set({ authed: true }),
  logout: () => set({ authed: false }),
  setAuthMode: (mode) => set({ authMode: mode }),
  setStateName: (name) => set({ stateName: name }),
  claim: () => set((s) => (s.claimed ? s : { claimed: true, coins: s.coins + 250 })),
  reveal: () => set((s) => (s.scratched ? s : { scratched: true, coins: s.coins + 50 })),
}));
