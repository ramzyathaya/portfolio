import { nav, site } from "@/data/site";
import { asset } from "@/lib/asset";

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="wrap flex flex-wrap items-center justify-between gap-x-8 gap-y-3 py-8 text-[15px] max-xl:pb-24 text-muted">
        <p>© {new Date().getFullYear()} {site.name}</p>
        <nav aria-label="Footer">
          <ul className="-mx-2 flex flex-wrap">{nav.map(({ id, label }) => <li key={id}><a href={asset(`/#${id}`)} className="block px-2 py-3 hover:text-ink">{label}</a></li>)}</ul>
        </nav>
      </div>
    </footer>
  );
}
