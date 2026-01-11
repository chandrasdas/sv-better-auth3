<div class="home-container">
	<div class="home-content">
		<h1>Welcome to SvelteKit Auth</h1>
		<p class="subtitle">
			A complete authentication system built with SvelteKit 5, Better-Auth, and Drizzle ORM
		</p>

		<div class="features">
			<div class="feature">
				<h3>🔐 Secure Authentication</h3>
				<p>Email/password authentication with Better-Auth</p>
			</div>
			<div class="feature">
				<h3>✨ Modern Stack</h3>
				<p>SvelteKit 5 with runes and snippets</p>
			</div>
			<div class="feature">
				<h3>🗄️ Database</h3>
				<p>SQLite with Drizzle ORM</p>
			</div>
			<div class="feature">
				<h3>✅ Validation</h3>
				<p>Client and server-side validation with Valibot</p>
			</div>
		</div>

		<div class="cta-buttons">
			<a href="/register" class="btn btn-primary">Get Started</a>
			<a href="/login" class="btn btn-secondary">Login</a>
		</div>
	</div>
</div>

<style>
	.home-container {
		min-height: 100vh;
		background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
		display: flex;
		align-items: center;
		justify-content: center;
		padding: 2rem;
	}

	.home-content {
		text-align: center;
		color: white;
		max-width: 56rem;
	}

	h1 {
		font-size: 3rem;
		font-weight: 800;
		margin-bottom: 1rem;
	}

	.subtitle {
		font-size: 1.25rem;
		margin-bottom: 3rem;
		opacity: 0.9;
	}

	.features {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
		gap: 1.5rem;
		margin-bottom: 3rem;
	}

	.feature {
		background: rgba(255, 255, 255, 0.1);
		backdrop-filter: blur(10px);
		border-radius: 0.5rem;
		padding: 1.5rem;
		border: 1px solid rgba(255, 255, 255, 0.2);
	}

	.feature h3 {
		font-size: 1.25rem;
		margin-bottom: 0.5rem;
	}

	.feature p {
		opacity: 0.9;
	}

	.cta-buttons {
		display: flex;
		gap: 1rem;
		justify-content: center;
	}

	.btn {
		padding: 0.75rem 2rem;
		border-radius: 0.375rem;
		font-weight: 600;
		text-decoration: none;
		transition: all 0.2s;
		display: inline-block;
	}

	.btn-primary {
		background-color: white;
		color: #667eea;
	}

	.btn-primary:hover {
		transform: translateY(-2px);
		box-shadow: 0 10px 20px rgba(0, 0, 0, 0.2);
	}

	.btn-secondary {
		background-color: transparent;
		color: white;
		border: 2px solid white;
	}

	.btn-secondary:hover {
		background-color: rgba(255, 255, 255, 0.1);
	}
</style>
