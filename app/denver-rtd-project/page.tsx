import Image from "next/image";

export default function DenverRtdProjectPage() {
  return (
    <main className="document-page">
      <nav className="document-actions" aria-label="Document navigation">
        <a href="/#projects">Back to projects</a>
        <a href="/denver-rtd-project.pdf" download>
          Download PDF
        </a>
      </nav>
      <h1>Denver RTD Project</h1>
      <Image
        className="document-image"
        src="/images/denver-rtd-document.jpg"
        alt="Denver RTD project proposal. Download the PDF for accessible text."
        width={1836}
        height={2376}
        loading="eager"
        unoptimized
      />
    </main>
  );
}
