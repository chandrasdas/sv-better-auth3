<script lang="ts">
	import './layout.css';
	import favicon from '$lib/assets/favicon.svg';

	let { children } = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

<nav class="navbar">
	<div class="nav-container">
		<a href="/" class="nav-brand">SvelteKit Auth</a>
		<div class="nav-links">
			<a href="/">Home</a>
			<a href="/login">Login</a>
			<a href="/register">Register</a>
			<a href="/dashboard">Dashboard</a>
		</div>
	</div>
</nav>

<main>
	{@render children()}
</main>

<style>
	.navbar {
		background-color: #1f2937;
		box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1);
	}

	.nav-container {
		max-width: 80rem;
		margin: 0 auto;
		padding: 1rem 1.5rem;
		display: flex;
		justify-content: space-between;
		align-items: center;
	}

	.nav-brand {
		font-size: 1.25rem;
		font-weight: 700;
		color: white;
		text-decoration: none;
	}

	.nav-links {
		display: flex;
		gap: 1.5rem;
	}

	.nav-links a {
		color: #d1d5db;
		text-decoration: none;
		font-weight: 500;
		transition: color 0.2s;
	}

	.nav-links a:hover {
		color: white;
	}

	main {
		min-height: calc(100vh - 4rem);
	}
</style>
