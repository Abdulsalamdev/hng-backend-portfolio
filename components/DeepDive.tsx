export default function DeepDive() {
  return (
    <section className="section" id="deepdive">
      <h2 className="text-3xl font-bold mb-10">
        Featured Project Deep Dive
      </h2>

      {/* Problem */}
      <div className="card p-6 mb-6">
        <h3 className="text-xl font-semibold text-[#58A6FF] mb-3">
          Problem
        </h3>
        <p className="text-[#8B949E] leading-relaxed">
          Insighta Labs+ needed to support multiple interfaces
          (CLI and Web) while maintaining secure authentication,
          consistent authorization, and high-performance querying
          over a growing dataset.
        </p>
      </div>

      {/* Architecture */}
      <div className="card p-6 mb-6">
        <h3 className="text-xl font-semibold text-[#58A6FF] mb-3">
          System Architecture
        </h3>

        <div className="text-[#8B949E] font-mono text-sm space-y-2">
          <p>CLI Client ───────┐</p>
          <p>Web Client ───────┼──→ API Gateway (NestJS)</p>
          <p>                 │</p>
          <p>                 ↓</p>
          <p>        Auth Service (OAuth + JWT)</p>
          <p>                 ↓</p>
          <p>   RBAC + Query Layer + Cache</p>
          <p>                 ↓</p>
          <p>         PostgreSQL Database</p>
        </div>
      </div>

      {/* Key Systems */}
      <div className="grid md:grid-cols-2 gap-6 mb-6">
        <div className="card p-6">
          <h3 className="text-[#58A6FF] font-semibold mb-3">
            Authentication System
          </h3>
          <p className="text-[#8B949E] text-sm">
            Implemented GitHub OAuth with PKCE flow, issuing
            short-lived access tokens and refresh tokens for
            secure session management across CLI and Web.
          </p>
        </div>

        <div className="card p-6">
          <h3 className="text-[#58A6FF] font-semibold mb-3">
            Role-Based Access Control
          </h3>
          <p className="text-[#8B949E] text-sm">
            Built RBAC system enforcing admin and analyst roles
            across all endpoints to ensure strict authorization
            boundaries.
          </p>
        </div>

        <div className="card p-6">
          <h3 className="text-[#58A6FF] font-semibold mb-3">
            Query Optimization
          </h3>
          <p className="text-[#8B949E] text-sm">
            Introduced query normalization layer to ensure
            semantically identical queries produce identical
            cache keys, improving cache hit rates significantly.
          </p>
        </div>

        <div className="card p-6">
          <h3 className="text-[#58A6FF] font-semibold mb-3">
            CSV Ingestion Pipeline
          </h3>
          <p className="text-[#8B949E] text-sm">
            Built streaming-based ingestion for up to 500K rows
            per upload, ensuring non-blocking processing and
            graceful handling of invalid rows.
          </p>
        </div>
      </div>

      {/* Challenge */}
      <div className="card p-6">
        <h3 className="text-xl font-semibold text-[#58A6FF] mb-3">
          Key Engineering Challenge
        </h3>

        <p className="text-[#8B949E] leading-relaxed">
          One major challenge was ensuring that different query
          formats returned the same cached result. Without
          normalization, semantically identical queries would
          bypass the cache and cause unnecessary database load.
        </p>

        <p className="text-[#8B949E] mt-4 leading-relaxed">
          This was solved by converting parsed filters into a
          deterministic canonical structure before generating
          cache keys, ensuring consistency across all clients.
        </p>
      </div>
    </section>
  );
}