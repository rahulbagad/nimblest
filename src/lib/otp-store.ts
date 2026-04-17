interface OtpEntry {
  otp: string
  expiresAt: number
}

const globalForOtp = globalThis as unknown as { _otpStore: Map<string, OtpEntry> }

if (!globalForOtp._otpStore) {
  globalForOtp._otpStore = new Map<string, OtpEntry>()
}

export const otpStore = globalForOtp._otpStore
export type { OtpEntry }
