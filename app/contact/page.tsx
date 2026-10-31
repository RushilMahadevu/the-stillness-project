import type { Metadata } from "next"
import Link from "next/link"

export const metadata: Metadata = {
  title: "Contact | The Stillness Project",
  description:
    "Contact Rushil Mahadevu about the completed survey study and research paper.",
  alternates: { canonical: "/contact" },
}
export default function Contact() {
  return (
    <div className="research-site">
      <header className="page-intro">
        <p className="eyebrow">Contact / Research correspondence</p>
        <h1>
          Continue the
          <br />
          <em>conversation.</em>
        </h1>
        <p>
          For questions about the paper, the survey method, or the findings,
          contact Rushil Mahadevu.
        </p>
        <a className="study-button" href="mailto:rushil.mahadevu@gmail.com">
          Email the researcher ↗
        </a>
      </header>
      <section className="study-section study-split">
        <div>
          <h2>
            A completed project.
            <br />
            An open conversation.
          </h2>
        </div>
        <div className="reading-copy">
          <p>
            The study has concluded and participation is closed. Feedback on the
            research and questions about the written paper are welcome.
          </p>
          <p>
            <a
              className="text-link break-all"
              href="mailto:rushil.mahadevu@gmail.com"
            >
              rushil.mahadevu@gmail.com
            </a>
          </p>
          <Link className="text-link" href="/report">
            Read the paper →
          </Link>
        </div>
      </section>
    </div>
  )
}
