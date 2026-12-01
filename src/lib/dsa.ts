/** Pattern groups on the DSA page, in display order. Labels are in src/i18n/ui.ts (dsa.pattern.<id>). */
export const dsaPatterns = ['bfs', 'dijkstra', 'dfs', 'stack', 'simulation'] as const;
export type DsaPattern = (typeof dsaPatterns)[number];
