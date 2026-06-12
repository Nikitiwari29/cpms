// ── User roles ────────────────────────────────────────────────
export enum UserRole {
  STUDENT = 'STUDENT',
  TPO = 'TPO',
  COMPANY = 'COMPANY',
}

// ── Application status pipeline ──────────────────────────────
export enum ApplicationStatus {
  APPLIED = 'APPLIED',
  SHORTLISTED = 'SHORTLISTED',
  INTERVIEW = 'INTERVIEW',
  SELECTED = 'SELECTED',
  REJECTED = 'REJECTED',
}

// ── Placement drive status ────────────────────────────────────
export enum DriveStatus {
  UPCOMING = 'UPCOMING',
  ACTIVE = 'ACTIVE',
  CLOSED = 'CLOSED',
}

// ── API response wrapper (used everywhere) ────────────────────
export interface ApiResponse<T = unknown> {
  success: boolean
  message: string
  data?: T
  errors?: string[]
}

// ── Auth types ────────────────────────────────────────────────
export interface JwtPayload {
  userId: string
  role: UserRole
  email: string
}

export interface TokenPair {
  accessToken: string
  refreshToken: string
}

// ── User ──────────────────────────────────────────────────────
export interface User {
  id: string
  email: string
  role: UserRole
  createdAt: Date
}

// ── Student profile ───────────────────────────────────────────
export interface StudentProfile {
  id: string
  userId: string
  fullName: string
  rollNumber: string
  branch: string
  year: number
  cgpa: number
  resumeUrl?: string
}

// ── Placement drive ───────────────────────────────────────────
export interface PlacementDrive {
  id: string
  companyId: string
  role: string
  package: number
  location: string
  eligibleBranches: string[]
  minCgpa: number
  applicationDeadline: Date
  driveDate: Date
  status: DriveStatus
  description: string
}

// ── Application ───────────────────────────────────────────────
export interface Application {
  id: string
  studentId: string
  driveId: string
  status: ApplicationStatus
  appliedAt: Date
}
