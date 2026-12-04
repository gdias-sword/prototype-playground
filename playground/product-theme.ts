import fs from 'node:fs';
import path from 'node:path';

import { isProduct, type Product } from '@/playground/products';
import { prototypeRef } from '@/playground/prototypes';

export function readPrototypeProduct(pathname: string): Product | undefined {
  const ref = prototypeRef(pathname);
  if (!ref) return undefined;

  try {
    const meta = JSON.parse(
      fs.readFileSync(
        path.join(process.cwd(), 'app', ref.username, ref.slug, 'meta.json'),
        'utf8',
      ),
    ) as {
      product?: unknown;
    };
    return isProduct(meta.product) ? meta.product : undefined;
  } catch {
    return undefined;
  }
}
