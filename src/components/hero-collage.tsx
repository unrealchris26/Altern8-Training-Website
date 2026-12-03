import Image from "next/image";
import { site } from "@/lib/site";
import { HeroVideo } from "./hero-video";
import s from "./hero-collage.module.css";

export function HeroCollage() {
  const { testimonial } = site;
  return (
    <div className={`${s.collage} enter-card`}>
      <div className={s.stage}>
        <figure className={s.main}>
          <Image
            src="/images/collage-padwork.jpg"
            alt="Members doing boxing pad work together at an outdoor Altern8 session"
            width={1400}
            height={1867}
            priority
            sizes="(min-width: 768px) 660px, 100vw"
            className={s.mainImg}
          />
          <span aria-hidden className={s.fade} />
          <figcaption className={s.caption}>
            Outdoor &amp; indoor sessions
          </figcaption>
        </figure>

        <HeroVideo />

        <a href={site.claimIntroHref} className={s.price}>
          <span className={s.eyebrow}>4-week intro</span>
          <span className={s.priceRow}>
            <span className={s.amount}>{site.offer.price}</span>
            <span className={s.allIn}>all in</span>
          </span>
          <span className={`${s.priceSub} block`}>
            Unlimited small-group classes
            <br />+ 8 nutrition lessons
          </span>
        </a>

        <figure className={s.testimonial}>
          <svg
            aria-hidden
            viewBox="0 0 30 22"
            className={s.quoteMark}
            fill="#FBCE07"
          >
            <path d="M0 22V13.2C0 5.9 3.6 1.5 10.8 0l1.4 3.1C8.4 4.3 6.6 6.6 6.4 10H12v12H0Zm17.8 0V13.2C17.8 5.9 21.4 1.5 28.6 0L30 3.1c-3.8 1.2-5.6 3.5-5.8 6.9h5.6v12h-12Z" />
          </svg>
          <blockquote className={s.quote}>
            <p>
              <span className={s.highlight}>{testimonial.quote}</span>
            </p>
          </blockquote>
          <figcaption className={s.footer}>
            <span className={s.name}>{testimonial.name}</span>
            <span className={s.context}>{testimonial.context}</span>
          </figcaption>
        </figure>
      </div>
    </div>
  );
}
