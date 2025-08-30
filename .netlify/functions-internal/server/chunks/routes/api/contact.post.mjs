import { d as defineEventHandler, r as readBody } from '../../_/nitro.mjs';
import 'node:http';
import 'node:https';
import 'node:events';
import 'node:buffer';
import 'node:fs';
import 'node:path';
import 'node:crypto';

const contact_post = defineEventHandler(async (event) => {
  const body = await readBody(event);
  console.log("Contact form submission:", body);
  return { ok: true };
});

export { contact_post as default };
//# sourceMappingURL=contact.post.mjs.map
