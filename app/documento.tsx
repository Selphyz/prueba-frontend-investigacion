import Link from "next/link";
import type { Documento } from "./documentos";

export function DocumentPage({ document }: { document: Documento }) {
  const { title, description, date, sections, Content, slug } = document;
  return (
    <main id="contenido" tabIndex={-1} className="wrap reading">
      <Link href="/">Todos los documentos</Link>
      <header className="article-heading">
        <h1>{title}</h1>
        {date && <time dateTime="2026-12-11">{date}</time>}
        {slug === "coordinacion-iniciativa" && <p>{description}</p>}
      </header>
      <div className="reading-grid">
        <nav className="contents" aria-label="En este documento">
          <h2>En este documento</h2>
          <ul>{sections.map(({ id, title }) => <li key={id}><a href={"#" + id}>{title}</a></li>)}</ul>
        </nav>
        <article className="article" aria-label={title}><Content /></article>
      </div>
    </main>
  );
}
