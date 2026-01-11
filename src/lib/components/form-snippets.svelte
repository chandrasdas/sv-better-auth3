<script lang="ts">
	// Reusable form snippets using Svelte 5 snippet feature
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

{#snippet submitButton(text: string, isLoading: boolean, disabled: boolean = false)}
	<button type="submit" disabled={isLoading || disabled} class="submit-btn">
		{#if isLoading}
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

<style>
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
