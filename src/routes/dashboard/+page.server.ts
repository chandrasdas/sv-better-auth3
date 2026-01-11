import { redirect } from '@sveltejs/kit';

export const load = async (event) => {
    // Check if user is authenticated
    if (!event.locals.session || !event.locals.user) {
        // Redirect to login if not authenticated
        throw redirect(303, '/login');
    }

    // Return user data
    return {
        user: event.locals.user
    };
};
