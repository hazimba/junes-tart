import Image from "next/image";
import ScrollVideoHero from "@/components/scroll-video-hero";
import { Badge } from "@/components/ui/badge";
import {
  ArrowUpRight,
  MessageCircle,
  Heart,
  Cookie,
  Gift,
  Sparkles,
} from "lucide-react";

const WHATSAPP_NUMBER = "60132082329";

const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  "Assalamualaikum, saya berminat nak order tart nenas untuk Raya. Boleh share details?"
)}`;

const features = [
  {
    icon: Cookie,
    title: "Rasa Yang Dirindu",
    description:
      "Pastri lembut dan buttery, dengan inti nenas yang manis-manis masam. Sekali rasa, terus teringat raya masa kecil. Confirm tangan nak capai lagi satu!",
  },
  {
    icon: Heart,
    title: "Dibuat Dengan Kasih",
    description:
      "Setiap biji disiapkan satu per satu, penuh teliti macam buat untuk family sendiri. Sebab kami tahu, hidangan untuk tetamu memang kena special.",
  },
  {
    icon: Gift,
    title: "Buah Tangan Raya",
    description:
      "Nak beraya rumah mak ayah, mertua atau jiran? Bawa sebalang tart nenas. Simple gift, tapi tanda kita ingat dekat mereka.",
  },
];

const HomePage = () => {
  return (
    <main className="overflow-x-clip bg-[#faf6ed] text-[#38271b]">
      {/* Scroll-driven video */}
      <ScrollVideoHero />

      {/* Introduction */}
      <section className="px-6 py-24 text-center md:py-36">
        <div className="mx-auto max-w-4xl">
          <span className="text-xs font-medium uppercase tracking-[0.3em] text-[#a17b42]">
            Rasa macam di rumah
          </span>

          <h2 className="mt-6 font-serif text-5xl leading-tight tracking-tight md:text-7xl">
            Setiap gigitan,{" "}
            <span className="italic text-[#a17b42]">ada kenangan.</span>
          </h2>

          <p className="mx-auto mt-8 max-w-xl text-base leading-relaxed text-[#806e5d] md:text-lg">
            Ingat lagi suasana pagi raya dekat kampung? Bau masakan dari dapur,
            gelak tawa di ruang tamu, dan sebalang tart nenas yang tup-tup dah
            tinggal separuh sebelum tetamu sampai.
          </p>

          <p className="mx-auto mt-4 max-w-xl leading-relaxed text-[#806e5d]">
            Balik kampung ke, beraya jauh dari family ke, biar tart nenas kami
            bawa balik that warm feeling ke meja anda.
          </p>
        </div>
      </section>

      {/* Product section */}
      <section
        id="product"
        className="mx-auto grid max-w-7xl items-center gap-12 px-6 pb-24 md:grid-cols-2 md:gap-20 md:px-12 md:pb-36"
      >
        <div className="relative aspect-square overflow-hidden rounded-[2rem] bg-[#e8dbc6]">
          <Image
            src="/images/tart-nenas.webp"
            alt="Tart nenas homemade berwarna keemasan"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />

          <Badge className="absolute left-5 top-5 rounded-full border-0 bg-[#faf6ed] px-4 py-2 text-[#38271b]">
            <Sparkles className="mr-1 size-3" />
            Koleksi Raya
          </Badge>
        </div>

        <div>
          <p className="text-xs uppercase tracking-[0.25em] text-[#a17b42]">
            Yang selalu orang cari
          </p>

          <h2 className="mt-4 font-serif text-5xl tracking-tight md:text-6xl">
            Tart Nenas Klasik.
          </h2>

          <p className="mt-6 leading-relaxed text-[#806e5d]">
            Pastri keemasan yang buttery, digandingkan dengan inti nenas manis
            dan sedikit masam. Ini lah kuih raya yang tetamu cari dulu, dan
            family pula simpan senyap-senyap untuk kemudian.
          </p>

          <p className="mt-4 leading-relaxed text-[#806e5d]">
            Sedap dimakan dengan teh panas, dihidang masa open house, atau
            simpan satu balang untuk diri sendiri. Penat buat persiapan raya,
            you deserve it too!
          </p>

          <div className="my-8 h-px bg-[#38271b]/10" />

          <div className="flex items-center gap-2 text-sm text-[#806e5d]">
            <span className="size-2 shrink-0 rounded-full bg-green-600" />
            Order Raya dah dibuka. PM je, kami sedia bantu.
          </div>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex h-14 w-full items-center justify-center gap-3 whitespace-nowrap rounded-full bg-[#38271b] px-8 text-sm font-medium text-[#faf6ed] transition-colors hover:bg-[#59402e] sm:w-auto"
          >
            <MessageCircle className="size-5 shrink-0" />
            Order di WhatsApp
            <ArrowUpRight className="size-4 shrink-0" />
          </a>
        </div>
      </section>

      {/* Product highlights */}
      <section className="border-y border-[#38271b]/10 bg-[#f0e8da] px-6 py-20 md:py-28">
        <div className="mx-auto grid max-w-6xl gap-12 text-center md:grid-cols-3">
          {features.map((feature) => (
            <div key={feature.title} className="flex flex-col items-center">
              <div className="mb-6 flex size-16 items-center justify-center rounded-full border border-[#a17b42]/30">
                <feature.icon
                  className="size-7 text-[#a17b42]"
                  strokeWidth={1.3}
                />
              </div>

              <h3 className="font-serif text-2xl">{feature.title}</h3>

              <p className="mt-3 max-w-xs text-sm leading-relaxed text-[#806e5d]">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Raya call to action */}
      <section className="bg-[#38271b] px-6 py-24 text-center text-[#faf6ed] md:py-36">
        <div className="mx-auto max-w-3xl">
          <p className="text-xs uppercase tracking-[0.3em] text-[#eac27b]">
            Jangan tunggu last minute
          </p>

          <h2 className="mt-6 font-serif text-5xl md:text-7xl">
            Tetamu nak datang?
            <br />
            <span className="italic text-2xl text-[#eac27b]">
              Sambut dengan yang manis.
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-md leading-relaxed text-[#faf6ed]/65">
            Rumah nak kemas, rendang nak masak, baju raya pun belum gosok.
            Takpe, bab tart nenas serahkan pada kami. Roger je berapa balang
            nak, kita plan sama-sama.
          </p>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-10 inline-flex h-14 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#eac27b] px-10 text-sm font-medium text-[#38271b] transition-colors hover:bg-[#f5d59b]"
          >
            Jom WhatsApp Kami
            <ArrowUpRight className="size-4 shrink-0" />
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="flex flex-col items-center justify-between gap-4 border-t border-white/10 bg-[#38271b] px-6 py-8 text-[#faf6ed]/60 md:flex-row md:px-12">
        {/* <span className="font-serif text-xl text-[#faf6ed]">TartNenas.</span> */}

        <p className="text-xs">
          © 2027 Juns Tart. Dibuat dengan kasih di Malaysia.
        </p>
      </footer>
    </main>
  );
};

export default HomePage;
