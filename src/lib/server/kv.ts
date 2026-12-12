import { KV_REST_API_TOKEN, KV_REST_API_URL } from '$app/env/private';
import { createClient } from '@vercel/kv';

export const getKV = () => createClient({ url: KV_REST_API_URL, token: KV_REST_API_TOKEN });
