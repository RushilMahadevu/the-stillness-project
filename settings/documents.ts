import { Paths } from "@/lib/pageroutes"

export const Documents: Paths[] = [
  {
    title: "Project overview",
    href: "/project-overview",
    heading: "The completed study",
  },
  {
    title: "Methodology",
    href: "/study-details",
    items: [
      { title: "Survey topics", href: "/survey-topics" },
      { title: "Privacy & data", href: "/privacy" },
    ],
  },
  {
    title: "Study status",
    href: "/participation",
    items: [{ title: "Survey archive", href: "/survey" }],
  },
  { title: "About the researcher", href: "/researcher" },
  { title: "Project record", href: "/updates" },
]
