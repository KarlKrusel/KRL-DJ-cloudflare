import { createFileRoute } from "@tanstack/react-router";
import { ArrowLeft, ArrowUpRight, Download } from "lucide-react";

/* The PDF and preview live in public/resume. To update: rebuild the resume
   (Documents & Misc\DJ resume\build_resume_html.py), copy KRL_DJ_Resume.pdf over
   public/resume/KRL-DJ-Resume.pdf, refresh preview.jpg, and push. */
const PDF = "/resume/KRL-DJ-Resume.pdf";
const PREVIEW = "/resume/preview.jpg";
const UPDATED = "December 2026";

export const Route = createFileRoute("/resume")({
  head: () => ({
    meta: [
      { title: "KRL DJ Resume | Karl Krusel" },
      {
        name: "description",
        content:
          "Download the KRL DJ resume: residencies, Screen Show live visuals, full production rig, and booking info.",
      },
      { property: "og:title", content: "KRL DJ Resume | Karl Krusel" },
      { property: "og:image", content: PREVIEW },
    ],
  }),
  component: ResumePage,
});

function ResumePage() {
  return (
    <div className="dark min-h-screen bg-background text-foreground">
      <header className="site-header">
        <div className="site-width header-inner">
          <a href="/" className="krl-wordmark header-logo" aria-label="KRL home">
            KRL
          </a>
          <a href="/#contact" className="brand-action header-book">
            Book <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
      </header>

      <main className="site-width resume-page">
        <div className="resume-intro">
          <p className="eyebrow">Resume</p>
          <h1 className="section-title">KRL DJ resume.</h1>
          <p className="body-copy">
            One page: residencies, Screen Show, the rig I bring, and how to book. Prints clean in
            black and white.
          </p>
          <div className="resume-actions">
            <a href={PDF} download="KRL-DJ-Resume.pdf" className="brand-action">
              <Download className="w-4 h-4" /> Download PDF
            </a>
            <a href={PDF} target="_blank" rel="noreferrer" className="quiet-action">
              Open in browser <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
          <p className="resume-meta">PDF · 1 page · updated {UPDATED}</p>
          <a href="/" className="text-link resume-back">
            <ArrowLeft className="w-4 h-4" /> Back to krl-dj.com
          </a>
        </div>

        <a href={PDF} target="_blank" rel="noreferrer" className="resume-preview" aria-label="Open the resume PDF">
          <img src={PREVIEW} alt="Preview of the KRL DJ resume" width={1275} height={1650} />
        </a>
      </main>
    </div>
  );
}
