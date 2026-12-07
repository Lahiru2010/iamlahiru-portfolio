import { notFound } from 'next/navigation'
import CaseStudy from '@/components/case/CaseStudy'
import { portfolioSet } from '@/data/portfolio'
import '../case.css'

export function generateStaticParams() {
  return portfolioSet.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }) {
  const { slug } = await params
  const p = portfolioSet.find((x) => x.slug === slug)
  if (!p) return {}
  return {
    title: `${p.title} — Case study | Lahiru Chathuranga`,
    description: p.summary || p.subTitle,
    openGraph: { images: [p.image || p.cover] },
  }
}

export default async function WorkPage({ params }) {
  const { slug } = await params
  const index = portfolioSet.findIndex((p) => p.slug === slug)
  if (index === -1) notFound()
  return <CaseStudy index={index} />
}
