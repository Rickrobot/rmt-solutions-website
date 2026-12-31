import Image from 'next/image'
import Link from 'next/link'

export default function CaseStudyCard({ title, description, category, image, href }) {
  return (
    <article className="group">
      <div className="aspect-[4/3] md:aspect-[4/5] bg-slate-800 relative overflow-hidden">
        {image ? (
          <Image
            src={image}
            alt={title}
            fill
            sizes="(max-width: 767px) 100vw, 33vw"
            className="object-cover group-hover:scale-[1.03] transition-transform duration-700"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-slate-700 to-slate-800" />
        )}
      </div>
      <div className="pt-6">
        <span className="text-amber-400 text-base font-medium">
          {category}
        </span>
        <h3 className="font-display text-3xl lg:text-4xl font-semibold leading-[1.02] text-white mt-2 mb-3">{title}</h3>
        <p className="text-gray-400 text-base mb-4 max-w-md">{description}</p>
        <Link href={href || '/case-studies'} className="text-amber-400 hover:text-amber-300 text-base font-semibold">
          Read case study →
        </Link>
      </div>
    </article>
  )
}
