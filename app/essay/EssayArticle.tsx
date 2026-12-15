import Image from "next/image";
import Link from "next/link";
import type { EssayEntry } from "./content";

const exhibitionAnchors: Record<string, string> = {
  "01": "january",
  "02": "february",
  "03": "march",
  "04": "april",
  "05": "may",
  "06": "june",
  "07": "july",
  "08": "august",
  "09": "september",
  "10": "october",
  "11": "november",
};

function InlineText({ text }: { text: string }) {
  return text.split(/(\*\*[^*]+\*\*)/g).map((part, index) =>
    part.startsWith("**") && part.endsWith("**")
      ? <strong key={index}>{part.slice(2, -2)}</strong>
      : part,
  );
}

function EssayHeader() {
  return (
    <header className="site-header essay-header">
      <Link className="wordmark" href="/" aria-label="색채와 쉼 월간 매거진 처음으로">
        <span>색채와 쉼</span>
        <small>월간 매거진</small>
      </Link>
      <nav className="site-nav" aria-label="주요 메뉴">
        <Link href="/#top">전시</Link>
        <Link href="/essay" aria-current="page">에세이</Link>
        <Link href="/credits">크레딧</Link>
      </nav>
    </header>
  );
}

export default function EssayArticle({ entry }: { entry: EssayEntry }) {
  const exhibitionAnchor = exhibitionAnchors[entry.index];
  const coverExcerpt = entry.subtitle ?? entry.excerpt;

  return (
    <>
      <EssayHeader />
      <main className="article-scroll">
        <header className="article-hero">
          <div className="article-hero-copy">
            <p className="eyebrow">ESSAY / {entry.month}</p>
            <span className="article-number" aria-hidden="true">{entry.index}</span>
            <h1>{entry.title}</h1>
            <p className="article-scripture">{entry.scripture}</p>
            <p className="article-cover-excerpt">{coverExcerpt}</p>
          </div>
          <figure className={`article-hero-image ${entry.coverImage ? "" : "article-hero-placeholder"} ${entry.index === "09" ? "september-cover-image" : ""} ${entry.index === "10" ? "october-cover-image" : ""}`}>
            {entry.coverImage ? (
              <Image
                unoptimized
                priority
                width={entry.coverImage.width}
                height={entry.coverImage.height}
                src={entry.coverImage.src}
                alt={entry.coverImage.alt}
              />
            ) : (
              <div className="article-night-field" aria-label="7월 작품 이미지 준비 중">
                <i /><i /><i /><i /><i /><i /><i />
              </div>
            )}
          </figure>
        </header>

        <article className="article-body">
          {entry.guide && (
            <aside className="article-guide">
              {entry.guide.label ? <span>{entry.guide.label}</span> : null}
              <p>{entry.guide.text}</p>
            </aside>
          )}

          {entry.blocks.map((block, index) => {
            if (block.type === "dateline") {
              return (
                <div className="article-dateline" key={index}>
                  <time dateTime={block.date}>
                    {new Date(block.date).toLocaleDateString("ko-KR", { dateStyle: "long", timeZone: "UTC" })}
                  </time>
                  {block.note && <> <span>{block.note}</span></>}
                </div>
              );
            }
            if (block.type === "photos") {
              return (
                <div className={`article-photos article-photos-${block.layout}`} key={`photos-${index}`}>
                  {block.photos.map(({ src, width, height, alt, caption }) => (
                    <figure key={src}>
                      <Image unoptimized src={src} width={width} height={height} alt={alt} />
                      {caption && <figcaption>{caption}</figcaption>}
                    </figure>
                  ))}
                </div>
              );
            }
            if (block.type === "section") {
              return <h2 key={`${block.type}-${index}`}>{block.text}</h2>;
            }
            if (block.type === "quote") {
              return <blockquote key={`${block.type}-${index}`}>{block.text}</blockquote>;
            }
            if (block.type === "sourceQuote") {
              return <blockquote className="article-source-quote" key={`${block.type}-${index}`}>{block.text}</blockquote>;
            }
            if (block.type === "lines") {
              return <p className="article-lines" key={`${block.type}-${index}`}>{block.text}</p>;
            }
            return <p key={`${block.type}-${index}`}><InlineText text={block.text} /></p>;
          })}

          {entry.image && (
            <figure className={`article-end-image ${entry.image.width && entry.image.height && entry.image.width >= entry.image.height ? "is-landscape" : "is-portrait"}`}>
              <Image unoptimized width={entry.image.width ?? 1800} height={entry.image.height ?? 1200} src={entry.image.src} alt={entry.image.alt} />
              {entry.image.caption ? <figcaption>{entry.image.caption}</figcaption> : null}
            </figure>
          )}

          <nav className="article-navigation" aria-label="에세이 읽기 후 이동">
            {exhibitionAnchor && (
              <Link className="text-link article-navigation-primary" href={`/#${exhibitionAnchor}`}>
                전시로 돌아가기 <span aria-hidden="true">↗</span>
              </Link>
            )}
            <Link className="text-link" href="/essay">
              월별 에세이 목록으로 <span aria-hidden="true">→</span>
            </Link>
          </nav>

          <footer className="article-footer">
            <span>{entry.index} / {entry.title} · {entry.scripture}</span>
          </footer>
        </article>
      </main>
    </>
  );
}

