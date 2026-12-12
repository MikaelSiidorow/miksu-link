import assert from 'node:assert/strict';
import { once } from 'node:events';
import { createServer } from 'node:http';
import { preview } from 'vite';

const destination = 'https://example.com/';
const kv = createServer((request, response) => {
	response.setHeader('Content-Type', 'application/json');
	response.end(JSON.stringify([{ result: destination }]));
});
kv.listen(0, '127.0.0.1');
await once(kv, 'listening');
const address = kv.address();
assert.ok(address && typeof address !== 'string');
process.env.KV_REST_API_URL = `http://127.0.0.1:${address.port}`;
process.env.KV_REST_API_TOKEN = 'unused';

let server;
try {
	server = await preview({ preview: { host: '127.0.0.1', port: 0 } });
	assert.ok(server.resolvedUrls);
	const [base] = server.resolvedUrls.local;
	for (const [path, button] of [
		['/', 'Shorten URL'],
		['/?qr-code', 'Create Code']
	]) {
		const response = await fetch(new URL(path, base));
		assert.equal(response.status, 200, path);
		assert.ok((await response.text()).includes(button), `Missing ${button} on ${path}`);
	}

	const redirect = await fetch(new URL('/test', base), { redirect: 'manual' });
	assert.equal(redirect.status, 301);
	assert.equal(redirect.headers.get('location'), destination);
} finally {
	kv.close();
	await server?.close();
}
