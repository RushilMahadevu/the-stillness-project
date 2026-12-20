import Link from "next/link"

export function Footer() {
  return (
    <footer className="study-footer">
      <div>
        <Link className="site-wordmark" href="/">
          The Stillness Project
        </Link>
        <p>Research by Rushil Mahadevu</p>
      </div>
      <nav aria-label="Footer navigation">
        <Link href="/report">The paper</Link>
        <Link href="/progress">Findings & data</Link>
        <Link href="/docs/study-details/privacy">Privacy & data</Link>
        <Link href="/contact">Contact</Link>
      </nav>
      <p className="footer-credit">
        Icons from{" "}
        <a href="https://pixeliconlibrary.com/">Pixel Icon Library</a> by
        HackerNoon ·{" "}
        <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>
      </p>
    </footer>
  )
}
