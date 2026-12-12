import assert from 'node:assert/strict';
import { preview } from 'vite';

const server = await preview({ preview: { host: '127.0.0.1', port: 0 } });
try {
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
} finally {
	await server.close();
}
