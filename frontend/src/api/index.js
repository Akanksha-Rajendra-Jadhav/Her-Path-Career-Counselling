import { mock } from './mock.js';
import { real } from './real.js';
export const api = import.meta.env.VITE_API_URL ? real : mock;
export const TOKEN_KEY = 'herpath_token';
