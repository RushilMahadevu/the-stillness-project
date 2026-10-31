import Link from "next/link"

export function Footer() {
  return (
    <footer className="study-footer">
      <div>
        <Link className="site-wordmark" href="/">
          The Stillness Project
        </Link>
        <p>
          An independent survey study of quiet moments
          <br />
          and the pressure to keep going.
        </p>
        <span className="eyebrow">Study concluded · Paper written</span>
      </div>
      <nav aria-label="Footer navigation">
        <Link href="/report">The paper</Link>
        <Link href="/progress">Findings & data</Link>
        <Link href="/docs/study-details/privacy">Privacy & data</Link>
        <Link href="/contact">Contact</Link>
      </nav>
      <p className="footer-credit">
        Research by Rushil Mahadevu
        <br />© {new Date().getFullYear()}
      </p>
    </footer>
  )
}
