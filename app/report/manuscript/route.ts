import { readFile } from "node:fs/promises"
import path from "node:path"

export const dynamic = "force-static"
export async function GET() {
  const manuscript = await readFile(
    path.join(process.cwd(), "PAPER.MD"),
    "utf8"
  )
  return new Response(manuscript, {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Content-Disposition": 'attachment; filename="the-stillness-paradox.md"',
      "X-Content-Type-Options": "nosniff",
    },
  })
}
