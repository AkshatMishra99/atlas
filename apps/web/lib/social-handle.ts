/**
 * The handle a visitor recognises, from a profile URL:
 * "https://github.com/AkshatMishra99" → "AkshatMishra99",
 * "https://www.linkedin.com/in/akshat-mishra/" → "akshat-mishra".
 * Falls back to the bare URL when the path has no handle.
 */
export function socialHandle(href: string): string {
  const bare = href.replace(/^https?:\/\//i, '').replace(/^www\./i, '').replace(/\/+$/, '');

  try {
    const segments = new URL(href).pathname.split('/').filter((segment) => segment.length > 0);
    // LinkedIn: /in/<handle> or /company/<handle>; GitHub and most others: /<handle>.
    const handle = segments[0] === 'in' || segments[0] === 'company' ? segments[1] : segments[0];

    return handle ? decodeURIComponent(handle) : bare;
  } catch {
    return bare;
  }
}
