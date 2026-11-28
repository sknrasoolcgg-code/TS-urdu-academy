/**
 * API-Ready Endpoint Registry for future Java 21 / Spring Boot 3.x REST Backend.
 * Components depend strictly on service interfaces in `portalService.ts`, allowing
 * seamless replacement of mock adapters with live HTTP calls when the backend is connected.
 */

export const API_ENDPOINTS = {
  auth: '/api/auth',
  users: '/api/users',
  pages: '/api/pages',
  news: '/api/news',
  announcements: '/api/announcements',
  events: '/api/events',
  publications: '/api/publications',
  literature: '/api/literature',
  awards: '/api/awards',
  gallery: '/api/gallery',
  media: '/api/media',
  menus: '/api/menus',
  workflow: '/api/workflow',
  settings: '/api/settings',
  search: '/api/search',
} as const;

export interface ApiClientConfig {
  baseUrl: string;
  useMockData: boolean;
}

export const apiConfig: ApiClientConfig = {
  baseUrl: import.meta.env.VITE_API_BASE_URL ?? '',
  useMockData: true,
};
