export const profiles = ["Business", "Operations", "Data", "Technology"] as const;
export type Profile = (typeof profiles)[number];

export function canEnterCredentials(selected: readonly string[]): boolean {
  return selected.length > 0;
}

export function toggleProfile(selected: Profile[], profile: Profile): Profile[] {
  return selected.includes(profile)
    ? selected.filter(item => item !== profile)
    : profiles.filter(item => item === profile || selected.includes(item));
}

export function validateLogin(selected: Profile[], username: string, password: string): string | null {
  if (selected.length === 0) return "Select at least one profile for your persona.";
  if (!username.trim()) return "Enter your username or work email.";
  if (!password) return "Enter your password.";
  return null;
}