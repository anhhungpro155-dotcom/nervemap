import { MockAdapter } from './mock-adapter';
export type { DatabaseAdapter } from './adapter';

export const db = new MockAdapter();
