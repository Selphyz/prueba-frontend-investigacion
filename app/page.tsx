import Link from "next/link";
import { grupos } from "./documentos";

export default function Home() {
  return (
    <main id="contenido" tabIndex={-1} className="wrap">
      <div className="hero">
        <h1>IA y gestión de iniciativas</h1>
        <p>Boletines de inteligencia artificial y guías de trabajo para equipos de negocio y desarrollo.</p>
      </div>
      {grupos.map((group, index) => (
        <section className="shelf" key={group.title} id={index === 0 ? "novedades" : "gestion"}>
          <h2>{group.title}</h2>
          <ul className="document-list">
            {group.documents.map((document) => (
              <li key={document.slug}>
                <h3><Link href={"/" + document.slug}>{document.linkTitle}</Link></h3>
                <p>{document.description}</p>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </main>
  );
}
