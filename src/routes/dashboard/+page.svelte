<script lang="ts">
	import { goto } from '$app/navigation';
	import { signOut } from '$lib/auth-client';

	let { data } = $props();
	let isLoggingOut = $state(false);

	async function handleLogout() {
		isLoggingOut = true;

		try {
			await signOut();
			// Redirect to home page after logout
			await goto('/');
		} catch (error) {
			console.error('Logout error:', error);
		} finally {
			isLoggingOut = false;
		}
	}
</script>

<div class="dashboard-container">
	<div class="dashboard-card">
		<h1>Dashboard</h1>
		<p class="welcome-message">Welcome back!</p>

		<div class="user-info">
			<h2>Your Information</h2>
			<div class="info-item">
				<span class="label">Email:</span>
				<span class="value">{data.user.email}</span>
			</div>
			{#if data.user.name}
				<div class="info-item">
					<span class="label">Name:</span>
					<span class="value">{data.user.name}</span>
				</div>
			{/if}
		</div>

		<button onclick={handleLogout} disabled={isLoggingOut} class="logout-btn">
			{#if isLoggingOut}
				<span class="spinner"></span>
				Logging out...
			{:else}
				Logout
			{/if}
		</button>
	</div>
</div>

<style>
	.dashboard-container {
		min-height: 100vh;
		background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
		padding: 2rem;
	}

	.dashboard-card {
		max-width: 48rem;
		margin: 0 auto;
		background: white;
		border-radius: 0.5rem;
		box-shadow:
			0 20px 25px -5px rgba(0, 0, 0, 0.1),
			0 10px 10px -5px rgba(0, 0, 0, 0.04);
		padding: 2.5rem;
	}

	h1 {
		font-size: 2.25rem;
		font-weight: 700;
		color: #1f2937;
		margin-bottom: 0.5rem;
	}

	.welcome-message {
		color: #6b7280;
		font-size: 1.125rem;
		margin-bottom: 2rem;
	}

	.user-info {
		background: #f9fafb;
		border-radius: 0.375rem;
		padding: 1.5rem;
		margin-bottom: 2rem;
	}

	.user-info h2 {
		font-size: 1.25rem;
		font-weight: 600;
		color: #374151;
		margin-bottom: 1rem;
	}

	.info-item {
		display: flex;
		padding: 0.75rem 0;
		border-bottom: 1px solid #e5e7eb;
	}

	.info-item:last-child {
		border-bottom: none;
	}

	.label {
		font-weight: 500;
		color: #6b7280;
		min-width: 6rem;
	}

	.value {
		color: #1f2937;
	}

	.logout-btn {
		padding: 0.75rem 1.5rem;
		background-color: #ef4444;
		color: white;
		border: none;
		border-radius: 0.375rem;
		font-size: 1rem;
		font-weight: 500;
		cursor: pointer;
		transition: all 0.2s;
		display: flex;
		align-items: center;
		gap: 0.5rem;
	}

	.logout-btn:hover:not(:disabled) {
		background-color: #dc2626;
	}

	.logout-btn:disabled {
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
</style>
