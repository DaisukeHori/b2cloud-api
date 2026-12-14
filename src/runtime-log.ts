/**
 * Logs the Node.js runtime version once per cold start (security update check).
 * Version only: no secrets, no environment values.
 */
console.log(JSON.stringify({ event: 'node-runtime', node: process.version }));
