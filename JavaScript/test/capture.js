/**
 * Runs `action` and returns everything it wrote with console.log, one entry per line.
 * The JavaScript counterpart of the Java project's StdOut.capture helper.
 */
export function capture(action) {
  const original = console.log;
  const lines = [];
  console.log = (...args) => lines.push(args.join(' '));
  try {
    action();
  } finally {
    console.log = original;
  }
  return lines.join('\n');
}
