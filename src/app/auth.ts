export const USER_ROLES = ['Admin', 'HR', 'Manager', 'Employee'] as const;

export type Role = (typeof USER_ROLES)[number];

export function isRole(value: unknown): value is Role {
  return typeof value === 'string' &&
    (USER_ROLES as readonly string[]).includes(value);
}

export function getCurrentRole(): Role | null {
  if (typeof localStorage === 'undefined' || !getAuthToken()) {
    return null;
  }

  const role = localStorage.getItem('role');
  return isRole(role) ? role : null;
}

export function getAuthToken(): string | null {
  if (typeof localStorage === 'undefined') {
    return null;
  }

  return localStorage.getItem('authToken');
}

export function clearAuthSession(): void {
  if (typeof localStorage === 'undefined') {
    return;
  }

  localStorage.removeItem('authToken');
  localStorage.removeItem('userId');
  localStorage.removeItem('username');
  localStorage.removeItem('role');
}
