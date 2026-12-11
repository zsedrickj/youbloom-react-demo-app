import '@testing-library/jest-dom';
import { TextDecoder, TextEncoder } from 'node:util';

// jsdom lacks these; React Router needs them.
Object.assign(global, { TextEncoder, TextDecoder });

afterEach(() => localStorage.clear());
