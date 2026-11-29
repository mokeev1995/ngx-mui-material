export { flushReact as flush } from 'ngx-react-interop/testing';

/** Flushes Angular and React several times: nested bridges mount one Angular render later. */
export async function settle(rounds = 3): Promise<void> {
  const { flushReact } = await import('ngx-react-interop/testing');
  for (let i = 0; i < rounds; i++) await flushReact();
}
