import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { site } from "@/lib/site";

const LINK = "text-[15px] text-[#E6E3DC] transition-colors duration-200 hover:text-volt";

const HEADING =
  "font-sans font-xwide text-[13px] font-bold tracking-[0.16em] text-volt";

// Internal routes go through next/link; `external` opens in a new tab.
function FooterLink({
  href,
  external = false,
  className = LINK,
  children,
}: {
  href: string;
  external?: boolean;
  className?: string;
  children: ReactNode;
}) {
  if (href.startsWith("/")) {
    return (
      <Link href={href} className={className}>
        {children}
      </Link>
    );
  }
  return (
    <a
      href={href}
      className={className}
      {...(external && { target: "_blank", rel: "noopener noreferrer" })}
    >
      {children}
      {external && <span className="sr-only"> (opens in a new tab)</span>}
    </a>
  );
}

export function SiteFooter() {
  return (
    <footer className="bg-[#0B0B0B] px-[max(5vw,20px)] pb-8 pt-[88px] font-inter leading-[normal] text-[#F5F3EE]">
      <div className="mx-auto flex max-w-[1216px] flex-col gap-16">
        {/* Columns wrap onto their own rows as the screen narrows. */}
        <div className="flex flex-wrap gap-x-10 gap-y-12">
          <div className="flex min-w-0 flex-[1.6_1_300px] flex-col items-start gap-5">
            <Image
              src="/images/altern8-wordmark.png"
              alt="Altern8 Training"
              width={800}
              height={110}
              className="h-[34px] w-auto"
            />
            <p className="max-w-[32ch] text-[16px] leading-[1.6] text-[#A9A69F]">
              Small-group training in St Ives, Sydney. Indoors at the studio,
              outdoors at the park.
            </p>
            {/* Header "Start 4-week intro" button: same link, shape and
                hover, at the footer design's size and type. */}
            <a
              href={site.claimIntroHref}
              className="pressable inline-flex items-center whitespace-nowrap rounded-[4px] bg-volt px-6 py-4 font-sans font-xwide text-[13px] font-bold tracking-[0.12em] text-[#111111] hover:bg-volt-hi"
            >
              START 4-WEEK INTRO
            </a>
          </div>

          <nav aria-label="Footer" className="flex min-w-0 flex-[1_1_180px] flex-col gap-3.5">
            <div className={HEADING}>EXPLORE</div>
            {site.nav.map((item) => (
              <FooterLink key={item.label} href={item.href}>
                {item.label}
              </FooterLink>
            ))}
            <FooterLink href={site.quizHref}>Where to start quiz</FooterLink>
          </nav>

          <div className="flex min-w-0 flex-[1_1_180px] flex-col gap-3.5">
            <div className={HEADING}>VISIT</div>
            <div className="flex flex-col gap-1">
              <span className="text-[13px] text-[#8A877F]">Indoors</span>
              <span className="text-[15px] leading-[1.5] text-[#E6E3DC]">
                161 Warrimoo Ave
                <br />
                St Ives Chase NSW 2075
              </span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-[13px] text-[#8A877F]">Outdoors</span>
              <span className="text-[15px] leading-[1.5] text-[#E6E3DC]">
                Putarri Reserve, St Ives
              </span>
            </div>
            <FooterLink
              href={site.directionsHref}
              external
              className="self-start text-[15px] font-semibold text-volt underline transition-colors duration-200 hover:text-[#FFE066]"
            >
              Get directions
            </FooterLink>
          </div>

          <div className="flex min-w-0 flex-[1_1_180px] flex-col gap-3.5">
            <div className={HEADING}>CONTACT</div>
            <FooterLink href="tel:0450909388">{site.phone.display}</FooterLink>
            <FooterLink href={`mailto:${site.email}`}>{site.email}</FooterLink>
            <FooterLink href={site.chatWithKpHref}>Book a chat with KP</FooterLink>
            <FooterLink href={site.social.instagram} external>
              Instagram
            </FooterLink>
            {/* Hidden until the Facebook page link is added in site.ts. */}
            {site.social.facebook && (
              <FooterLink href={site.social.facebook} external>
                Facebook
              </FooterLink>
            )}
          </div>
        </div>

        <div className="flex flex-wrap justify-between gap-x-6 gap-y-3 border-t border-[#222222] pt-6 text-[14px] text-[#8A877F]">
          <span>© 2026 Altern8 Training. All rights reserved.</span>
          <span className="flex gap-6">
            <FooterLink href={site.legal.privacy} className="underline transition-colors duration-200 hover:text-[#E6E3DC]">
              Privacy policy
            </FooterLink>
            <FooterLink href={site.legal.terms} className="underline transition-colors duration-200 hover:text-[#E6E3DC]">
              Terms
            </FooterLink>
          </span>
        </div>
      </div>
    </footer>
  );
}
