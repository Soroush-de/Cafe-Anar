import Link from "next/link";
import Footer from "@/components/Footer";
import { Scene1, Scene2, Scene3, Scene4, Scene5, Scene6 } from "@/components/StoryArt";

export const metadata = {
  title: "قصه‌ی انار",
  description: "یک قصه‌ی کوچک و خیالی درباره‌ی دانه‌ای که می‌خواست کافه‌ای در چهارباغ بسازد.",
};

const panels = [
  {
    Scene: Scene1, wide: true,
    cap: "روزی روزگاری، توی یه باغ اصفهانی، یه انارِ شلوغ بود با صد تا دانه.",
    bubbles: [{ t: "بقیه دوست دارن همین‌جا بمونن. من می‌خوام ببینم اون‌ورِ دیوار چیه!", pos: { top: "22%", insetInlineEnd: "6%" } }],
  },
  {
    Scene: Scene2,
    cap: "یه روز باد وزید… و انارک قل خورد تا رسید به چهارباغ.",
    bubbles: [{ t: "وایسا! وایسا!", pos: { bottom: "10%", insetInlineEnd: "8%" } }],
  },
  {
    Scene: Scene3,
    cap: "اونجا یه دونه‌ی قهوه نشسته بود، خواب‌آلود.",
    bubbles: [{ t: "همه می‌دوئن و کسی یه لحظه نمی‌شینه.", pos: { top: "26%", insetInlineStart: "6%" } }],
  },
  {
    Scene: Scene4,
    cap: "کروسانِ خسته هم رسید.",
    bubbles: [{ t: "هیچ جا جا نداره؛ همه عجله دارن.", pos: { top: "24%", insetInlineEnd: "5%" } }],
  },
  {
    Scene: Scene5,
    cap: "پس خودشون یه جا ساختن.",
    bubbles: [{ t: "میز اینجا باشه. نورش از پنجره میاد.", pos: { bottom: "8%", insetInlineEnd: "5%" } }],
  },
  {
    Scene: Scene6, wide: true,
    cap: "حالا انار یه جای واقعیه، و یه صندلی خالی هم کنار پنجره منتظره.",
    bubbles: [{ t: "بیا بشین؛ چایی‌ت سرد نشه!", pos: { top: "20%", insetInlineStart: "6%" } }],
  },
];

export default function AboutPage() {
  return (
    <main className="about">
      <section className="story-intro" aria-labelledby="about-title">
        <h1 id="about-title">قصه‌ی انار</h1>
        <p>یه قصه‌ی کوچیک درباره‌ی دانه‌ای که می‌خواست یه جا بسازه.</p>
        <p className="fiction">این قصه خیالیه و تاریخچه‌ی رسمی کافه نیست.</p>
      </section>

      <section className="comic" aria-label="قصه‌ی تصویری">
        {panels.map(({ Scene, wide, cap, bubbles }, i) => (
          <figure key={i} className={`cpanel${wide ? " wide" : ""}`}>
            <Scene />
            <figcaption className="cap">{cap}</figcaption>
            {bubbles.map((b, j) => (
              <p key={j} className="bubble" style={b.pos}>{b.t}</p>
            ))}
          </figure>
        ))}
      </section>

      <section className="about-end">
        <p>صندلی کنار پنجره هنوز خالیه.</p>
        <div className="actions">
          <Link className="btn btn-light" href="/#order">سفارش بده</Link>
          <Link className="btn btn-ghost" href="/#visit">ما را پیدا کن</Link>
        </div>
      </section>
      <Footer />
    </main>
  );
}
