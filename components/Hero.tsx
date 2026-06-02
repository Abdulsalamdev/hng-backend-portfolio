import { portfolio } from "@/data/portfolio";

export default function Hero() {
  return (
    <section className="section min-h-screen flex items-center">
      <div className="space-y-8 max-w-4xl">

        {/* Small badge */}
        <div className="inline-flex items-center gap-2 text-[#58A6FF] text-sm border border-[#30363D] px-3 py-1 rounded-full">
          Backend Engineer
        </div>

        {/* Main identity */}
        <h1 className="text-5xl md:text-7xl font-bold leading-tight">
          {portfolio.name}
        </h1>

        {/* Command-line style intro (important for reviewer impact) */}
        <div className="bg-[#161B22] border border-[#30363D] rounded-lg p-4 font-mono text-sm text-[#8B949E]">
          <p>
            $ whoami → Backend Engineer building production-grade systems
          </p>
          <p>
            $ focus → APIs • Auth • Scalability • Data systems
          </p>
          <p>
            $ status → Available for backend engineering roles
          </p>
        </div>

        {/* Core pitch */}
        <p className="text-xl text-[#8B949E] max-w-3xl leading-relaxed">
          I build scalable backend systems with a focus on
          <span className="text-[#F0F6FC]"> authentication</span>,
          <span className="text-[#F0F6FC]"> API design</span>,
          <span className="text-[#F0F6FC]"> role-based access control</span>,
          and <span className="text-[#F0F6FC]">data-intensive systems</span>.
        </p>

        {/* HNG proof / engineering highlights */}
        <div className="grid md:grid-cols-2 gap-3 text-sm">

          <div className="border border-[#30363D] rounded-lg p-3">
            <p className="text-[#58A6FF]">Insighta Labs+</p>
            <p className="text-[#8B949E]">
              OAuth • RBAC • CLI + Web • Query Optimization
            </p>
          </div>

          <div className="border border-[#30363D] rounded-lg p-3">
            <p className="text-[#58A6FF]">Data Systems</p>
            <p className="text-[#8B949E]">
              500K+ CSV ingestion • Streaming processing • Validation
            </p>
          </div>

          <div className="border border-[#30363D] rounded-lg p-3">
            <p className="text-[#58A6FF]">OpenProfile</p>
            <p className="text-[#8B949E]">
              Profile API • Publish/Unpublish • Team collaboration
            </p>
          </div>

          <div className="border border-[#30363D] rounded-lg p-3">
            <p className="text-[#58A6FF]">Reliability</p>
            <p className="text-[#8B949E]">
              Retry engine • Backoff strategy • Failure handling
            </p>
          </div>
        </div>

        {/* Tech stack */}
        <div className="flex flex-wrap gap-2 pt-2">
          {portfolio.technologies.map((tech) => (
            <span
              key={tech}
              className="px-3 py-1 text-xs rounded-md border border-[#30363D] text-[#8B949E]"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}