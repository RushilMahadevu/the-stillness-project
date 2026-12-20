import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Contact | The Stillness Project",
  description: "Contact Rushil Mahadevu about the survey or paper.",
  alternates: { canonical: "/contact" },
}

export default function Contact() {
  return (
    <div className="research-site">
      <header className="page-intro contact-intro">
        <h1>Contact</h1>
        <p>Email Rushil Mahadevu with questions about the survey or paper.</p>
        <a className="study-button" href="mailto:rushil.mahadevu@gmail.com">
          rushil.mahadevu@gmail.com
        </a>
      </header>
    </div>
  )
}
