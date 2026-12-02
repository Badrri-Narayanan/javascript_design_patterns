/**
 * Runs `action` and returns everything it wrote with console.log, one entry per line.
 * The TypeScript counterpart of the Java project's StdOut.capture helper.
 */
export function capture(action: () => void): string {
  const original = console.log;
  const lines: string[] = [];
  console.log = (...args: unknown[]) => lines.push(args.join(' '));
  try {
    action();
  } finally {
    console.log = original;
  }
  return lines.join('\n');
}
