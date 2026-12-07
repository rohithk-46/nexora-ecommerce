import { UserProfile } from '../types';

/**
 * MOCK AUTHENTICATION SERVICE
 * ---------------------------------------------------------------------------
 * Strictly for frontend demonstration when no backend is configured.
 * Replace these methods with real API calls (e.g., OAuth / JWT / Firebase)
 * before deploying to production.
 */

interface MockAccountRecord {
  profile: UserProfile;
  passwordHash: string; // Demo only
}

const ACCOUNTS_STORAGE_KEY = 'nexora_mock_accounts_v1';

const DEFAULT_DEMO_ACCOUNT: MockAccountRecord = {
  profile: {
    id: 'usr-demo-01',
    name: 'Alex Morgan',
    email: 'alex@nexora.store',
    phone: '+1 (415) 555-0192',
    memberSince: '2025-09-14',
    preferences: {
      newsletter: true,
      orderUpdates: true,
      currency: 'USD',
    },
  },
  passwordHash: 'nexora123',
};

function getStoredAccounts(): MockAccountRecord[] {
  try {
    const raw = localStorage.getItem(ACCOUNTS_STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(ACCOUNTS_STORAGE_KEY, JSON.stringify([DEFAULT_DEMO_ACCOUNT]));
      return [DEFAULT_DEMO_ACCOUNT];
    }
    return JSON.parse(raw) as MockAccountRecord[];
  } catch {
    return [DEFAULT_DEMO_ACCOUNT];
  }
}

function saveAccounts(accounts: MockAccountRecord[]) {
  localStorage.setItem(ACCOUNTS_STORAGE_KEY, JSON.stringify(accounts));
}

export const mockAuthService = {
  login(email: string, password: string): { user?: UserProfile; error?: string } {
    const accounts = getStoredAccounts();
    const found = accounts.find(
      (acc) => acc.profile.email.toLowerCase() === email.trim().toLowerCase()
    );
    if (!found) {
      return { error: 'No account found with that email address.' };
    }
    if (found.passwordHash !== password) {
      return { error: 'Incorrect password. (Demo hint: alex@nexora.store / nexora123)' };
    }
    return { user: found.profile };
  },

  register(
    name: string,
    email: string,
    password: string
  ): { user?: UserProfile; error?: string } {
    const accounts = getStoredAccounts();
    const exists = accounts.some(
      (acc) => acc.profile.email.toLowerCase() === email.trim().toLowerCase()
    );
    if (exists) {
      return { error: 'An account with this email already exists.' };
    }
    const newUser: UserProfile = {
      id: `usr-${Date.now()}`,
      name: name.trim(),
      email: email.trim().toLowerCase(),
      memberSince: new Date().toISOString().split('T')[0],
      preferences: {
        newsletter: true,
        orderUpdates: true,
        currency: 'USD',
      },
    };
    saveAccounts([...accounts, { profile: newUser, passwordHash: password }]);
    return { user: newUser };
  },

  requestPasswordReset(email: string): { success: boolean; message: string } {
    const accounts = getStoredAccounts();
    const exists = accounts.some(
      (acc) => acc.profile.email.toLowerCase() === email.trim().toLowerCase()
    );
    if (!exists) {
      return {
        success: false,
        message: 'No account found with that email address.',
      };
    }
    return {
      success: true,
      message: `A password reset link has been simulated for ${email}.`,
    };
  },
};
