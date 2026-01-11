<script lang="ts">
	import { goto } from '$app/navigation';
	import { signUp } from '$lib/auth-client';
	import { registerSchemaWithMatch } from '$lib/validation';
	import * as v from 'valibot';

	// Form state using Svelte 5 $state rune
	let email = $state('');
	let password = $state('');
	let confirmPassword = $state('');
	let isLoading = $state(false);
	let errorMessage = $state<string | null>(null);
	let fieldErrors = $state<Record<string, string>>({});

	async function handleSubmit(e: Event) {
		e.preventDefault();

		// Reset errors
		errorMessage = null;
		fieldErrors = {};

		// Client-side validation
		const result = v.safeParse(registerSchemaWithMatch, { email, password, confirmPassword });

		if (!result.success) {
			// Extract field errors
			for (const issue of result.issues) {
				const path = issue.path?.[0]?.key as string;
				if (path) {
					fieldErrors[path] = issue.message;
				}
			}
			return;
		}

		// Submit registration
		isLoading = true;

		try {
			const response = await signUp.email({
				email: result.output.email,
				password: result.output.password,
				name: result.output.email.split('@')[0] // Use email prefix as name
			});

			if (response.error) {
				errorMessage = response.error.message || 'Registration failed. Please try again.';
			} else {
				// Redirect to dashboard on success
				await goto('/dashboard');
			}
		} catch (error) {
			errorMessage = 'An unexpected error occurred. Please try again.';
			console.error('Registration error:', error);
		} finally {
			isLoading = false;
		}
	}
</script>

{#snippet inputField(
	label: string,
	type: string,
	name: string,
	value: string,
	error: string | undefined,
	oninput: (e: Event) => void
)}
	<div class="form-group">
		<label for={name}>{label}</label>
		<input
			{type}
			id={name}
			{name}
			{value}
			{oninput}
			class:error={!!error}
			aria-invalid={!!error}
			aria-describedby={error ? `${name}-error` : undefined}
		/>
		{#if error}
			<span class="error-message" id="{name}-error">{error}</span>
		{/if}
	</div>
{/snippet}

{#snippet submitButton(text: string, loading: boolean)}
	<button type="submit" disabled={loading} class="submit-btn">
		{#if loading}
			<span class="spinner"></span>
			Loading...
		{:else}
			{text}
		{/if}
	</button>
{/snippet}

{#snippet errorDisplay(message: string | null)}
	{#if message}
		<div class="error-banner" role="alert">
			{message}
		</div>
	{/if}
{/snippet}

<div class="auth-container">
	<div class="auth-card">
		<h1>Register</h1>
		<p class="subtitle">Create a new account to get started.</p>

		{@render errorDisplay(errorMessage)}

		<form onsubmit={handleSubmit}>
			{@render inputField('Email', 'email', 'email', email, fieldErrors.email, (e: Event) => {
				email = (e.target as HTMLInputElement).value;
			})}

			{@render inputField(
				'Password',
				'password',
				'password',
				password,
				fieldErrors.password,
				(e: Event) => {
					password = (e.target as HTMLInputElement).value;
				}
			)}

			{@render inputField(
				'Confirm Password',
				'password',
				'confirmPassword',
				confirmPassword,
				fieldErrors.confirmPassword,
				(e: Event) => {
					confirmPassword = (e.target as HTMLInputElement).value;
				}
			)}

			{@render submitButton('Register', isLoading)}
		</form>

		<p class="auth-link">
			Already have an account? <a href="/login">Login here</a>
		</p>
	</div>
</div>

<style>
	.auth-container {
		min-height: 100vh;
		display: flex;
		align-items: center;
		justify-content: center;
		background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
		padding: 1rem;
	}

	.auth-card {
		background: white;
		border-radius: 0.5rem;
		box-shadow:
			0 20px 25px -5px rgba(0, 0, 0, 0.1),
			0 10px 10px -5px rgba(0, 0, 0, 0.04);
		padding: 2.5rem;
		width: 100%;
		max-width: 28rem;
	}

	h1 {
		font-size: 1.875rem;
		font-weight: 700;
		color: #1f2937;
		margin-bottom: 0.5rem;
	}

	.subtitle {
		color: #6b7280;
		margin-bottom: 2rem;
	}

	.auth-link {
		text-align: center;
		margin-top: 1.5rem;
		color: #6b7280;
	}

	.auth-link a {
		color: #3b82f6;
		text-decoration: none;
		font-weight: 500;
	}

	.auth-link a:hover {
		text-decoration: underline;
	}

	.form-group {
		margin-bottom: 1.5rem;
	}

	label {
		display: block;
		margin-bottom: 0.5rem;
		font-weight: 500;
		color: #374151;
	}

	input {
		width: 100%;
		padding: 0.75rem;
		border: 1px solid #d1d5db;
		border-radius: 0.375rem;
		font-size: 1rem;
		transition: all 0.2s;
	}

	input:focus {
		outline: none;
		border-color: #3b82f6;
		box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
	}

	input.error {
		border-color: #ef4444;
	}

	.error-message {
		display: block;
		margin-top: 0.5rem;
		font-size: 0.875rem;
		color: #ef4444;
	}

	.submit-btn {
		width: 100%;
		padding: 0.75rem 1.5rem;
		background-color: #3b82f6;
		color: white;
		border: none;
		border-radius: 0.375rem;
		font-size: 1rem;
		font-weight: 500;
		cursor: pointer;
		transition: all 0.2s;
		display: flex;
		align-items: center;
		justify-content: center;
		gap: 0.5rem;
	}

	.submit-btn:hover:not(:disabled) {
		background-color: #2563eb;
	}

	.submit-btn:disabled {
		opacity: 0.6;
		cursor: not-allowed;
	}

	.spinner {
		width: 1rem;
		height: 1rem;
		border: 2px solid rgba(255, 255, 255, 0.3);
		border-top-color: white;
		border-radius: 50%;
		animation: spin 0.6s linear infinite;
	}

	@keyframes spin {
		to {
			transform: rotate(360deg);
		}
	}

	.error-banner {
		padding: 1rem;
		background-color: #fee2e2;
		border: 1px solid #fecaca;
		border-radius: 0.375rem;
		color: #991b1b;
		margin-bottom: 1.5rem;
	}
</style>
