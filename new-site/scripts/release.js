// Copies the finished build to the top of the repository, which is the
// folder GitHub Pages serves at sommer-tutoring.com.
import { cp, rm } from 'node:fs/promises';

const root = new URL('../../', import.meta.url);
await rm(new URL('assets/', root), { recursive: true, force: true });
await cp(new URL('../dist/', import.meta.url), root, { recursive: true });
