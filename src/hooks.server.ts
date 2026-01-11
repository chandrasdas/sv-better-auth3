import { auth } from '$lib/server/auth';
import type { Handle } from '@sveltejs/kit';

export const handle: Handle = async ({ event, resolve }) => {
    // Handle Better-Auth API routes
    const authRequest = await auth.api.getSession({ headers: event.request.headers });

    // Attach session to locals
    event.locals.session = authRequest?.session ?? null;
    event.locals.user = authRequest?.user ?? null;

    return resolve(event);
};
