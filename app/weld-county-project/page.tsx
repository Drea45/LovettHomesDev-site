import Image from "next/image";

export default function WeldCountyProjectPage() {
  return (
    <main className="document-page">
      <nav className="document-actions" aria-label="Document navigation">
        <a href="/#projects">Back to projects</a>
        <a href="/weld-county-project.pdf" download>
          Download PDF
        </a>
      </nav>
      <h1>Weld County Project</h1>
      <Image
        className="document-image"
        src="/images/weld-county-document.jpg"
        alt="Weld County affordable homes project overview."
        width={1836}
        height={2376}
        loading="eager"
        unoptimized
      />
    </main>
  );
}
