// Intentionally public credentials for the shared, read-only demonstration account.
export const demoCredentials = {
  email: 'demo@zling.test',
  password: 'ZlingDemo1!',
} as const

export const isDemoAccount = (email?: string | null) =>
  email?.toLowerCase() === demoCredentials.email
