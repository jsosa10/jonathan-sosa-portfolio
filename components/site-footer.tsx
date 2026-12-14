import { site } from "@/content/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-line">
      <div className="wrap flex flex-col gap-2 py-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>{site.name}</p>
        <p>{site.sampleDataNote}</p>
      </div>
    </footer>
  );
}
