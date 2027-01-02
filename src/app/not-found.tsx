import type { Metadata } from "next";
import { site } from "@/data/site";
import { asset } from "@/lib/asset";

export const metadata: Metadata = { title: `Page not found | ${site.name}` };

export default function NotFound() {
  return (
    <section className="hero lost">
      <div className="wrap">
        <div>
          <h1>This route does not stop here.</h1>
          <p>Error 404. The link may be old or mistyped.</p>
          <p><a href={asset("/")} className="plate">Go to the home page</a></p>
        </div>
      </div>
    </section>
  );
}
