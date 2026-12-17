import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { CalendarCheck, Mail, MapPin, Phone } from "lucide-react";
import { site } from "@/lib/site";
import { FacebookIcon, InstagramIcon, WhatsAppIcon } from "./social-icons";

const SOCIAL = [
  { label: "Facebook", href: site.social.facebook, Icon: FacebookIcon },
  { label: "Instagram", href: site.social.instagram, Icon: InstagramIcon },
  { label: "WhatsApp", href: site.social.whatsapp, Icon: WhatsAppIcon },
] as const;

const LINK = "text-[15px] text-[#E6E3DC] transition-colors duration-200 hover:text-volt";

// Contact links and the address carry a small yellow icon on the left.
const ICON = "size-4 shrink-0 text-volt";
const ICON_LINK = `${LINK} inline-flex items-center gap-2.5 self-start`;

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
    <footer className="bg-[#0B0B0B] px-[max(5vw,20px)] pb-8 pt-[88px] max-sm:pt-14 font-inter leading-[normal] text-[#F5F3EE]">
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

          <nav aria-label="Members" className="flex min-w-0 flex-[1_1_180px] flex-col gap-3.5">
            <div className={HEADING}>MEMBERS</div>
            <FooterLink href={site.membershipHoldHref}>Pause your membership</FooterLink>
          </nav>

          <div className="flex min-w-0 flex-[1_1_180px] flex-col gap-3.5">
            <div className={HEADING}>VISIT</div>
            <div className="flex items-start gap-2.5">
              <MapPin aria-hidden className={`${ICON} mt-[3px]`} strokeWidth={2.25} />
              <span className="text-[15px] leading-[1.5] text-[#E6E3DC]">
                161 Warrimoo Ave
                <br />
                St Ives Chase NSW 2075
              </span>
            </div>
            {/* Indented to line up with the address text, past the pin. */}
            <FooterLink
              href={site.directionsHref}
              external
              className="ml-[26px] self-start text-[15px] font-semibold text-volt underline transition-colors duration-200 hover:text-[#FFE066]"
            >
              Get directions
            </FooterLink>
          </div>

          <div className="flex min-w-0 flex-[1_1_180px] flex-col gap-3.5">
            <div className={HEADING}>CONTACT</div>
            <FooterLink href="tel:0450909388" className={ICON_LINK}>
              <Phone aria-hidden className={ICON} strokeWidth={2.25} />
              {site.phone.display}
            </FooterLink>
            <FooterLink href={`mailto:${site.email}`} className={ICON_LINK}>
              <Mail aria-hidden className={ICON} strokeWidth={2.25} />
              {site.email}
            </FooterLink>
            <FooterLink href={site.chatWithTeamHref} className={ICON_LINK}>
              <CalendarCheck aria-hidden className={ICON} strokeWidth={2.25} />
              Book a chat with our team
            </FooterLink>
            {/* Social icons. Each link is a 40px tap target; the row is
                pulled left so the first icon lines up with the text above. */}
            <ul className="-ml-[9px] flex items-center gap-1">
              {SOCIAL.map(({ label, href, Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${label} (opens in a new tab)`}
                    title={label}
                    className="grid size-10 place-items-center text-[#E6E3DC] transition-colors duration-200 hover:text-volt"
                  >
                    <Icon className="size-[22px]" />
                  </a>
                </li>
              ))}
            </ul>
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
