export default function Home() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9] font-sans">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-16 text-center">
        <span className="inline-block bg-[#58a6ff]/10 text-[#58a6ff] text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full mb-6">
          Mobile UX Intelligence
        </span>
        <h1 className="text-4xl md:text-5xl font-bold text-white leading-tight mb-5">
          Stop Nagging Your Users.<br />Start Measuring the Damage.
        </h1>
        <p className="text-lg text-[#8b949e] mb-8 max-w-xl mx-auto">
          Mobile App Nag Analyzer crawls your mobile site, detects install prompts and friction patterns, scores your UX, and gives you AI-powered recommendations to fix it — before users bounce.
        </p>
        <a
          href={checkoutUrl}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-4 rounded-lg text-lg transition-colors"
        >
          Get Started — $149/month
        </a>
        <p className="mt-4 text-sm text-[#8b949e]">Cancel anytime. No contracts.</p>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
            <div className="text-2xl mb-2">📱</div>
            <h3 className="font-semibold text-white mb-1">Mobile Simulation</h3>
            <p className="text-sm text-[#8b949e]">Headless browser visits your site as a real mobile user, capturing every prompt and overlay.</p>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
            <div className="text-2xl mb-2">🧠</div>
            <h3 className="font-semibold text-white mb-1">AI UX Scoring</h3>
            <p className="text-sm text-[#8b949e]">Get a 0–100 nag score with detailed breakdown of each friction point detected on your pages.</p>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
            <div className="text-2xl mb-2">📊</div>
            <h3 className="font-semibold text-white mb-1">Actionable Fixes</h3>
            <p className="text-sm text-[#8b949e]">Prioritized recommendations your team can implement immediately to reduce drop-off.</p>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-md mx-auto px-6 pb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="bg-[#161b22] border border-[#58a6ff]/40 rounded-2xl p-8 text-center shadow-lg">
          <p className="text-[#58a6ff] font-semibold uppercase tracking-widest text-xs mb-3">Pro Plan</p>
          <p className="text-5xl font-bold text-white mb-1">$149</p>
          <p className="text-[#8b949e] mb-6">/month</p>
          <ul className="text-left space-y-3 mb-8 text-sm">
            {[
              'Unlimited URL scans',
              'Mobile simulation via headless browser',
              'AI-powered nag pattern detection',
              'UX friction scoring (0–100)',
              'Prioritized fix recommendations',
              'Weekly automated re-scans',
              'Slack & email alerts',
              'PDF reports for stakeholders',
            ].map((f) => (
              <li key={f} className="flex items-center gap-2">
                <span className="text-[#58a6ff]">✓</span>
                <span className="text-[#c9d1d9]">{f}</span>
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg transition-colors text-center"
          >
            Start Analyzing Now
          </a>
          <p className="mt-3 text-xs text-[#8b949e]">Secure checkout via Lemon Squeezy</p>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-6">
          <div className="border-b border-[#30363d] pb-6">
            <h3 className="font-semibold text-white mb-2">What exactly does the analyzer detect?</h3>
            <p className="text-[#8b949e] text-sm">It detects smart app banners, interstitial install prompts, sticky bottom bars, modal overlays, push notification requests, and any other pattern that interrupts the user's browsing flow on mobile.</p>
          </div>
          <div className="border-b border-[#30363d] pb-6">
            <h3 className="font-semibold text-white mb-2">How is the UX score calculated?</h3>
            <p className="text-[#8b949e] text-sm">Our AI evaluates timing, frequency, dismissibility, screen coverage, and recurrence of each detected pattern. Scores are weighted by severity and combined into a single 0–100 nag score — lower is better.</p>
          </div>
          <div className="pb-6">
            <h3 className="font-semibold text-white mb-2">Can I cancel anytime?</h3>
            <p className="text-[#8b949e] text-sm">Yes. Cancel from your Lemon Squeezy dashboard at any time. You keep access until the end of your billing period with no questions asked.</p>
          </div>
        </div>
      </section>

      <footer className="text-center text-xs text-[#8b949e] pb-10">
        &copy; {new Date().getFullYear()} Mobile App Nag Analyzer. All rights reserved.
      </footer>
    </main>
  )
}
