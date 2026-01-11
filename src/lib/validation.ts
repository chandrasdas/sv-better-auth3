import * as v from 'valibot';

// Login schema
export const loginSchema = v.object({
    email: v.pipe(
        v.string('Email is required'),
        v.email('Please enter a valid email address')
    ),
    password: v.pipe(
        v.string('Password is required'),
        v.minLength(8, 'Password must be at least 8 characters')
    )
});

// Register schema
export const registerSchema = v.object({
    email: v.pipe(
        v.string('Email is required'),
        v.email('Please enter a valid email address')
    ),
    password: v.pipe(
        v.string('Password is required'),
        v.minLength(8, 'Password must be at least 8 characters'),
        v.regex(/[A-Z]/, 'Password must contain at least one uppercase letter'),
        v.regex(/[a-z]/, 'Password must contain at least one lowercase letter'),
        v.regex(/[0-9]/, 'Password must contain at least one number')
    ),
    confirmPassword: v.string('Please confirm your password')
});

// Add password match validation
export const registerSchemaWithMatch = v.pipe(
    registerSchema,
    v.forward(
        v.partialCheck(
            [['password'], ['confirmPassword']],
            (input) => input.password === input.confirmPassword,
            'Passwords do not match'
        ),
        ['confirmPassword']
    )
);

export type LoginInput = v.InferOutput<typeof loginSchema>;
export type RegisterInput = v.InferOutput<typeof registerSchemaWithMatch>;
