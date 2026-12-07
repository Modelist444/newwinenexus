import { prerender } from 'react-dom/static';
import { Root } from './Root.tsx';

/** Build-time only (see scripts/prerender.mjs): render the full page to HTML, waiting for any lazy sections. */
export async function render(): Promise<string> {
  const { prelude } = await prerender(<Root />);
  return new Response(prelude).text();
}
