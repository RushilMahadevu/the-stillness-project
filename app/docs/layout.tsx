import Link from "next/link"

import { PageRoutes } from "@/lib/pageroutes"
import { Sidebar } from "@/components/navigation/sidebar"

export default function Documents({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <div className="docs-site mx-auto max-w-7xl">
      <div className="flex items-start gap-6 lg:gap-12 xl:gap-16">
        <Sidebar />
        <div className="min-h-[calc(100vh-8rem)] flex-1 py-6 md:flex-[6] lg:py-8">
          <div className="prose prose-gray dark:prose-invert max-w-none">
            <details className="docs-mobile-contents md:hidden">
              <summary>Study documentation</summary>
              <nav aria-label="Study documentation">
                {PageRoutes.map((page) => (
                  <Link key={page.href} href={`/docs${page.href}`}>
                    {page.title}
                  </Link>
                ))}
              </nav>
            </details>
            {children}
          </div>
        </div>
      </div>
    </div>
  )
}
