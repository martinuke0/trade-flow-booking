export default function Home() {
  return (
    <main className="min-h-screen p-8 max-w-4xl mx-auto">
      <h1 className="text-4xl font-bold mb-4">Trade Flow</h1>
      <p className="text-xl text-gray-600 mb-8">
        Book trusted local HVAC, plumbing, and garage door pros. Fast. Reliable. No more waiting weeks.
      </p>
      <div className="grid md:grid-cols-3 gap-6">
        <div className="border p-6 rounded-lg">
          <h2 className="text-2xl font-semibold mb-2">For Homeowners</h2>
          <p>Find available techs in high-demand areas and book same-day or next-day service.</p>
        </div>
        <div className="border p-6 rounded-lg">
          <h2 className="text-2xl font-semibold mb-2">For Providers</h2>
          <p>Fill your schedule, get deposits, and stop losing jobs to slow response times.</p>
        </div>
        <div className="border p-6 rounded-lg">
          <h2 className="text-2xl font-semibold mb-2">High-Demand Markets</h2>
          <p>Built for places where trades are short: Midwest, Northeast older housing, Sun Belt AC demand.</p>
        </div>
      </div>
    </main>
  )
}
