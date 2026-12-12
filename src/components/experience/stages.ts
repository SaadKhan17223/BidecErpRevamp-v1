/** Real Estate development lifecycle stages, in order. Shared by server and client code. */
export const STAGES = ['land-and-planning', 'design', 'construction', 'sales', 'handover', 'operations', 'cross-cutting'] as const
export type Stage = (typeof STAGES)[number]
