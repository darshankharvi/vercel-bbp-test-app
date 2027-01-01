export default function HomePage() {
  return (
    <main>
      <h1>Vercel BBP Owned Test Deployment</h1>
      <p>Authorized test project for HackerOne security research.</p>
      <ul>
        <li>
          <code>GET /api/ping</code> — basic health check
        </li>
        <li>
          <code>GET /api/firewall-test</code> — route for testing your own Vercel Firewall deny rule
        </li>
      </ul>
    </main>
  );
}
