// Each published post owns a stable path even when a preview drops the query.
export const triageHooks = ['one-task', 'what-changed'] as const;
export const triageLink = (hook: string) => `/layoff-triage/linkedin/${hook}`;

export function triageHook(path: string) {
  return triageHooks.find(hook => triageLink(hook) === path.replace(/\/$/, ''));
}
