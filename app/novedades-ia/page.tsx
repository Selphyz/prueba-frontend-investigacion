import type { Metadata } from "next";
import { DocumentPage } from "../documento";
import { boletin as document } from "../documentos";

export const metadata: Metadata = {
  title: document.title,
  description: document.description,
};

export default function Page() {
  return <DocumentPage document={document} />;
}
