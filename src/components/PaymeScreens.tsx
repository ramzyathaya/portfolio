import { asset } from "@/lib/asset";

const screens = [
  { file: "payme-amount", w: 212, h: 471, caption: "Enter the amount", alt: "PayMe screen for creating a transaction, with an amount field and number pad" },
  { file: "payme-home", w: 254, h: 568, caption: "See it marked as paid", alt: "PayMe home screen showing a transaction marked Lunas, which means paid" },
  { file: "payme-login", w: 251, h: 560, caption: "Sign in", alt: "PayMe sign-in screen" },
];

/** Real screens from the final project report, with demo data. */
export function PaymeScreens({ count = 3 }: { count?: 2 | 3 }) {
  return (
    <div className="flex justify-center gap-4 sm:gap-7">
      {screens.slice(0, count).map(({ file, w, h, caption, alt }) => (
        <figure key={file} className="w-full max-w-[210px]">
          <img src={asset(`/projects/${file}.webp`)} width={w} height={h} loading="lazy" alt={alt} className="aspect-[9/20] w-full rounded-2xl border border-line bg-white object-cover object-top" />
          <figcaption className="small mt-2.5 text-center leading-snug">{caption}</figcaption>
        </figure>
      ))}
    </div>
  );
}
