/**
 * Anything wrapped in `placeholder()` is NOT real data yet.
 * The UI renders it with a dashed "Placeholder" badge so it is easy to spot.
 * Search the codebase for `placeholder(` to find every item to replace.
 */
export type Maybe<T> = { value: T; placeholder: boolean; note?: string }
export const real = <T,>(value: T): Maybe<T> => ({ value, placeholder: false })
export const placeholder = <T,>(value: T, note?: string): Maybe<T> => ({ value, placeholder: true, note })
