export default function Contact() {
  return (
    <section className="section" id="contact">
      <h2 className="text-3xl font-bold mb-8">
        Contact
      </h2>

      <div className="card p-6 space-y-6">
        <p className="text-[#8B949E] leading-relaxed">
          If you'd like to review my work, collaborate, or discuss backend engineering roles,
          feel free to reach out.
        </p>

        {/* Contact links */}
        <div className="flex flex-col gap-3 text-sm">
          <a
            href="mailto:abdulsalamakinyoola@gmail.com"
            className="text-[#58A6FF] hover:underline"
          >
            abdulsalamakinyoola@gmail.com
          </a>

          <a
            href="https://github.com/Abdulsalamdev"
            target="_blank"
            className="text-[#58A6FF] hover:underline"
          >
            GitHub: Abdulsalamdev
          </a>

          <a
            href="https://x.com/Abdulsalamdev"
            target="_blank"
            className="text-[#58A6FF] hover:underline"
          >
            Twitter: S Architect
          </a>

          <a
            href="https://linkedin.com/in/abdulsalam-akinyoola"
            target="_blank"
            className="text-[#58A6FF] hover:underline"
          >
            LinkedIn Profile 
          </a>
        </div>

        {/* Optional footer note */}
        <div className="pt-4 border-t border-[#30363D]">
          <p className="text-xs text-[#8B949E]">
            Backend Engineer • Open to Backend / API / Systems Engineering roles
          </p>
        </div>
      </div>
    </section>
  );
}