import { error, redirect } from '@sveltejs/kit';
import { getKV } from '../../lib/server/kv';
import type { RequestHandler } from './$types';

export const GET: RequestHandler = async ({ params }) => {
	const { slug } = params;
	const url = (await getKV().get(slug)) as string | undefined;

	if (!url) {
		error(404, { message: 'Not found' });
	}

	redirect(301, url, { external: true });
};
