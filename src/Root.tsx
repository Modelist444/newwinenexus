import { StrictMode } from 'react';
import App from './App.tsx';

/** The whole tree. Shared by the browser entry (main.tsx) and the build-time prerender (entry-prerender.tsx). */
export function Root() {
  return (
    <StrictMode>
      <App />
    </StrictMode>
  );
}
