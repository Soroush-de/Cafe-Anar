import Image from "next/image";
import Link from "next/link";
import Footer from "@/components/Footer";
import OrderStudio from "@/components/OrderStudio";
import OpenNow from "@/components/OpenNow";
import { Anarak, Bean, Croissant } from "@/components/StoryArt";
import { site } from "@/lib/site";

function Hero() {
  return (
    <section className="hero" id="home" aria-labelledby="hero-title">
      <div className="hero-media">
        <Image
          className="hero-img"
          src="/images/hero.webp"
          alt="تصویرسازی هنری از میز کافه: کروسان، تکه‌ای کیک انار و یک لاته، با نگاهی به گنبدی در دوردست"
          fill
          priority
          sizes="100vw"
        />
      </div>
      <div className="hero-shade" />
      <div className="hero-copy">
        <h1 id="hero-title">یه میز، یه فنجون،<br />یه مکثِ کوچیک.</h1>
        <p className="lede">کافه بیکری انار · چهارباغ بالا، اصفهان</p>
        <div className="actions">
          <a className="btn btn-light" href="#order">سفارش بده</a>
          <Link className="btn btn-ghost" href="/about">قصه‌ی انار</Link>
        </div>
      </div>
      <p className="hero-tag">تصویرسازی هنری</p>
    </section>
  );
}

function StoryTeaser() {
  return (
    <section className="teaser" aria-labelledby="teaser-title">
      <svg className="teaser-art" viewBox="0 0 360 150" role="img" aria-label="سه دوست: انارک، دانه‌ی قهوه و کروسان">
        <Anarak x={90} y={96} s={1.3} mood="smile" />
        <Bean x={180} y={98} s={1.15} mood="open" />
        <Croissant x={278} y={100} s={0.9} mood="smile" />
      </svg>
      <div className="teaser-text">
        <h2 id="teaser-title">انارک کجا رفت؟</h2>
        <p>یه دونه‌ی انار، یه دونه‌ی قهوه و یه کروسان خسته؛ قصه‌ی اینکه این کافه چطور شروع شد (البته خیالی).</p>
        <Link className="btn btn-light" href="/about">قصه را بخوان</Link>
      </div>
    </section>
  );
}

function Visit() {
  return (
    <section className="visit" id="visit" aria-labelledby="visit-title">
      <div className="visit-title">
        <h2 id="visit-title">قرار بعدی،<br />در انار.</h2>
        <OpenNow />
        <div className="actions">
          <a className="btn btn-red" href={site.neshan} target="_blank" rel="noreferrer">مسیریابی در نشان</a>
          <a className="btn btn-outline" href={`tel:${site.phone.tel}`}>تماس با انار</a>
        </div>
      </div>
      <dl className="details">
        <div><dt>نشانی</dt><dd>{site.address.text}</dd></div>
        <div><dt>ساعت کاری</dt><dd>{site.hours.text}</dd></div>
        <div><dt>تلفن</dt><dd><a className="phone" href={`tel:${site.phone.tel}`} dir="ltr">{site.phone.display}</a></dd></div>
        <div><dt>اینستاگرام</dt><dd><a href={site.instagram.url} target="_blank" rel="noreferrer" dir="ltr">@{site.instagram.handle}</a></dd></div>
      </dl>
    </section>
  );
}

export default function Home() {
  return (
    <main>
      <Hero />
      <OrderStudio />
      <StoryTeaser />
      <Visit />
      <Footer />
    </main>
  );
}
