import Image from "next/image";
import { notFound } from "next/navigation";
import { getArticle, journal } from "@/data/journal";
import { Eyebrow, GoldButton } from "@/components/compass/ui";
import { createMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/shared/JsonLd";
import { breadcrumbSchema, graph } from "@/lib/schema";
import { company } from "@/data/company";

export function generateStaticParams() {
  return journal.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) return {};
  return createMetadata({
    title: article.title,
    description: article.excerpt,
    path: `/journal/${article.slug}`,
  });
}

export default async function JournalArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();

  return (
    <article className="pb-24 pt-32 text-mist sm:pt-40">
      <JsonLd
        data={graph(
          {
            "@type": "Article",
            headline: article.title,
            description: article.excerpt,
            image: article.image,
            inLanguage: "el-GR",
            url: `${company.siteUrl}/journal/${article.slug}`,
            author: { "@id": `${company.siteUrl}/#organization` },
            publisher: { "@id": `${company.siteUrl}/#organization` },
          },
          breadcrumbSchema([
            { name: "Αρχική", path: "/" },
            { name: article.title, path: `/journal/${article.slug}` },
          ]),
        )}
      />
      <div data-reveal className="container-site max-w-3xl">
        <Eyebrow>{article.kicker} · {article.readingMinutes} λεπτά ανάγνωση</Eyebrow>
        <h1 className="h-display mt-5 text-[clamp(2.2rem,4.4vw,3.6rem)]">{article.title}</h1>
        <p className="mt-6 text-lg leading-relaxed text-mist/75">{article.excerpt}</p>
      </div>
      <div data-reveal className="container-site mt-12">
        <div className="relative aspect-[16/8] overflow-hidden">
          <Image src={article.image} alt={article.imageAlt} fill priority sizes="100vw" className="hero-settle object-cover" />
        </div>
      </div>
      <div data-reveal className="container-site mt-14 max-w-3xl space-y-12">
        {article.sections.map((section) => (
          <section key={section.heading}>
            <h2 className="font-display text-2xl font-light text-mist">{section.heading}</h2>
            {section.body.map((paragraph) => (
              <p key={paragraph.slice(0, 32)} className="mt-4 text-[1.02rem] leading-[1.85] text-mist/75">
                {paragraph}
              </p>
            ))}
          </section>
        ))}
        <div className="border-l-2 border-gold/70 pl-6">
          <p className="text-[1.05rem] leading-relaxed text-mist/85">{article.closing}</p>
          <GoldButton href="/epikoinonia" className="mt-6">Επικοινωνία</GoldButton>
        </div>
      </div>
    </article>
  );
}
