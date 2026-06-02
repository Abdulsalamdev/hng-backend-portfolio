export default function Reflection() {
  return (
    <section className="section">
      <h2 className="text-3xl font-bold mb-8">
        Learning Reflection
      </h2>

      <div className="card p-6 space-y-5">
        <p className="text-[#8B949E] leading-relaxed">
          During HNG, I moved from building simple CRUD APIs
          to working on production-style backend systems with
          real constraints around security, performance, and
          scalability.
        </p>

        <p className="text-[#8B949E] leading-relaxed">
          One of the biggest improvements in my thinking was
          understanding how authentication systems (OAuth + JWT)
          behave across multiple clients like CLI and web, and how
          to maintain consistency in session handling and access control.
        </p>

        <p className="text-[#8B949E] leading-relaxed">
          I also learned how important data design and query
          optimization are at scale. Working on Insighta Labs+
          helped me understand how poor query normalization can
          silently break caching systems and increase database load.
        </p>

        <p className="text-[#8B949E] leading-relaxed">
          Another key lesson was handling real-world data ingestion
          challenges. Processing large CSV files required thinking
          in terms of streaming, validation, partial failure handling,
          and ensuring the system remains responsive under load.
        </p>

        <p className="text-[#8B949E] leading-relaxed">
          Overall, HNG helped me shift my mindset from writing endpoints
          to designing systems — thinking about reliability, edge cases,
          and how services behave under pressure.
        </p>
      </div>
    </section>
  );
}