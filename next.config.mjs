/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      {
        source: "/report/manuscript",
        destination: "/papers/the-stillness-paradox-curieux.pdf",
        permanent: true,
      },
      {
        source: "/docs",
        destination: "/docs/project-overview",
        permanent: true,
      },
      {
        source: "/docs/participation/interview",
        destination: "/docs/participation",
        permanent: true,
      },
      {
        source: "/docs/participation/requirements",
        destination: "/docs/participation",
        permanent: true,
      },
      {
        source: "/docs/study-details/interview-topics",
        destination: "/docs/study-details/survey-topics",
        permanent: true,
      },
    ]
  },
}
export default nextConfig
