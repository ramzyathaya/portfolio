import { asset } from "@/lib/asset";

const screens = [
  { file: "payme-confirm", caption: "Enter the amount", alt: "PayMe design for confirming a transaction of Rp 100.000, with a number pad" },
  { file: "payme-qr", caption: "Show the QRIS code", alt: "PayMe design showing a QR code for this sale while waiting for payment" },
  { file: "payme-received", caption: "Payment received", alt: "PayMe design with a green check mark and the words Pembayaran diterima, which means payment received" },
];

/** Interface designs from the final project report, with demo data. The short version shows the last two. */
export function PaymeScreens({ count = 3 }: { count?: 2 | 3 }) {
  return (
    <div>
    <div className="flex justify-center gap-4 sm:gap-7">
      {screens.slice(-count).map(({ file, caption, alt }) => (
        <figure key={file} className="w-full max-w-[210px]">
          <img src={asset(`/projects/${file}.webp`)} width={430} height={932} loading="lazy" alt={alt} className="aspect-[430/932] w-full rounded-2xl border border-line bg-white object-cover object-top" />
          <figcaption className="small mt-2.5 text-center leading-snug">{caption}</figcaption>
        </figure>
      ))}
    </div>
    <p className="small mt-4 text-center">Interface designs from the project report, with demo data</p>
    </div>
  );
}
