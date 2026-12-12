import { defineEnvVars } from '@sveltejs/kit/env';

export const variables = defineEnvVars({
	KV_REST_API_URL: {},
	KV_REST_API_TOKEN: {}
});
