import Link from "next/link"

export default function NotFound() {
  return (
    <main className="st-ink">
      <div className="st-pagehead">
        <h1>Page not found</h1>
        <p className="lede">Nothing lives at this address. It may have moved in the redesign.</p>
      </div>
      <p className="st-more">
        <Link href="/">Go to the homepage</Link> or <Link href="/projects">see all projects</Link>.
      </p>
    </main>
  )
}
