import { site } from "@/data/site";
import { asset } from "@/lib/asset";

export function Header() {
  return (
    <header className="header">
      <div className="wrap bar">
        <a href={asset("/")} className="name">{site.name}</a>
        <nav aria-label="Main">
          <a href={asset("/#projects")}>Projects</a>
          <a href={asset("/#experience")}>Experience</a>
          <a href="#contact">Contact</a>
          <a href={asset(site.cv)} download className="plate"><span className="sr-only">Download </span>CV</a>
        </nav>
      </div>
    </header>
  );
}
