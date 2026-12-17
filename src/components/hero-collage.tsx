import Image from "next/image";
import { site } from "@/lib/site";
import { keepRanges } from "@/lib/keep-ranges";
import { HeroVideo } from "./hero-video";
import s from "./hero-collage.module.css";

export function HeroCollage() {
  const { memberQuote: q } = site;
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
            Indoor &amp; outdoor sessions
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
          <blockquote className={s.quote}>
            <p>
              &ldquo;{q.lead} <span className={s.highlight}>{keepRanges(q.highlight)}</span>&rdquo;
            </p>
          </blockquote>
          <figcaption className={s.footer}>
            <Image
              src={q.photo}
              alt={q.name}
              width={160}
              height={160}
              sizes="40px"
              className={s.avatar}
            />
            <span className={s.who}>
              <span className={s.name}>{q.name}</span>
              <span className={s.source}>
                <span className={s.stars} role="img" aria-label="5 stars">
                  {Array.from({ length: 5 }, (_, i) => (
                    <svg key={i} aria-hidden viewBox="0 0 24 24" fill="#FBCE07">
                      <path d="M12 17.3l6.2 3.7-1.6-7 5.4-4.7-7.2-.6L12 2 9.2 8.7l-7.2.6 5.4 4.7-1.6 7z" />
                    </svg>
                  ))}
                </span>
                {q.source}
              </span>
            </span>
          </figcaption>
        </figure>
      </div>
    </div>
  );
}
