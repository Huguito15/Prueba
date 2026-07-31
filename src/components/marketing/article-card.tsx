import { Link } from "@/i18n/navigation";
import { formatDate } from "@/lib/utils";
import { ImageWithSkeleton } from "@/components/ui/image-with-skeleton";
import type { ArticleData } from "@/modules/content/data/articles";

export function ArticleCard({ article }: { article: ArticleData }) {
  return (
    <Link href={`/journal/${article.slug}`} className="group block">
      <div className="relative aspect-[16/10] overflow-hidden bg-surface">
        <ImageWithSkeleton
          src={article.coverImage}
          alt={article.coverAlt}
          fill
          sizes="(min-width: 1024px) 33vw, 100vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <div className="mt-4">
        <p className="text-xs uppercase tracking-widest text-terracotta-deep">
          {article.categoryName}
        </p>
        <h3 className="mt-2 text-xl leading-snug">{article.title}</h3>
        <p className="mt-2 text-sm text-text-muted">{article.excerpt}</p>
        <p className="mt-3 text-xs text-text-muted">
          {formatDate(article.publishedAt)} · {article.readingTime} min de lectura
        </p>
      </div>
    </Link>
  );
}
