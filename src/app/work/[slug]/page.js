import { notFound } from 'next/navigation'
import CaseStudy from '@/components/case/CaseStudy'
import { portfolioSet, slugOf } from '@/data/portfolio'

// Build one static page per project at /work/<slug>
export function generateStaticParams() {
  return portfolioSet.map((p) => ({ slug: slugOf(p) }))
}

export async function generateMetadata({ params }) {
  const { slug } = await params
  const project = portfolioSet.find((p) => slugOf(p) === slug)
  if (!project) return {}
  return {
    title: `${project.title} — Case study · Lahiru Chathuranga`,
    description: project.description,
    openGraph: { images: [project.cover] },
  }
}

export default async function Page({ params }) {
  const { slug } = await params
  const index = portfolioSet.findIndex((p) => slugOf(p) === slug)
  if (index === -1) notFound()
  return <CaseStudy index={index} />
}
