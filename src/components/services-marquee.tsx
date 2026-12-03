import { site } from "@/lib/site";

function Row({ hidden = false }: { hidden?: boolean }) {
  return (
    <ul
      aria-hidden={hidden || undefined}
      className="flex shrink-0 items-center"
    >
      {site.services.map((s) => (
        <li key={s} className="flex items-center">
          <span className="font-xwide whitespace-nowrap px-6 text-[19px] font-extrabold uppercase leading-none tracking-[-0.01em] text-ink sm:px-8 lg:px-[30px] lg:text-[23px]">
            {s}
          </span>
          <span
            aria-hidden
            className="h-[18px] w-[14px] shrink-0 bg-ink [mask:url(/images/kettle-mark.png)_center/contain_no-repeat] lg:h-6 lg:w-[18px]"
          />
        </li>
      ))}
    </ul>
  );
}

export function ServicesMarquee() {
  return (
    <div className="relative z-10 overflow-hidden bg-volt">
      <p className="sr-only">
        Programs: {site.services.join(", ")}.
      </p>
      <div className="marquee-track flex w-max py-[13px] lg:py-[19px]">
        <Row />
        <Row hidden />
      </div>
    </div>
  );
}
