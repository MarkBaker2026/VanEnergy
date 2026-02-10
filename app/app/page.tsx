export default function Home() {
  return (
    <main style={{ padding: 24, maxWidth: 900, margin: "0 auto" }}>
      <h1 style={{ fontSize: 40, marginBottom: 8 }}>Van Energy</h1>
      <p style={{ fontSize: 18, lineHeight: 1.5 }}>
        Your site is now deployed correctly. Next we’ll drop in the full Builder + Diagram + Quote pages.
      </p>

      <div style={{ marginTop: 24, padding: 16, border: "1px solid #e5e7eb", borderRadius: 12 }}>
        <h2 style={{ marginTop: 0 }}>Next steps</h2>
        <ol style={{ lineHeight: 1.8 }}>
          <li>Confirm this page loads on your Vercel URL (no 404)</li>
          <li>I’ll then paste in the full Van Energy site + builder you asked for</li>
          <li>Connect vanenergy.co.uk in Vercel → add DNS records in GoDaddy</li>
        </ol>
      </div>
    </main>
  );
}
