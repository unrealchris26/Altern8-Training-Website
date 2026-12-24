// JSX types for WellnessLiving's custom elements:
// <wl-schedule-widget> (widgets.wellnessliving.com/schedule/widget.js, on /timetable)
// <wl-store-widget> (widgets.wellnessliving.com/store/widget.js, on /store)
import type { DetailedHTMLProps, HTMLAttributes } from "react";

type WellnessLivingWidget = DetailedHTMLProps<HTMLAttributes<HTMLElement>, HTMLElement> & {
  k_business: string;
  k_schema: string;
};

declare module "react" {
  namespace JSX {
    interface IntrinsicElements {
      "wl-schedule-widget": WellnessLivingWidget;
      "wl-store-widget": WellnessLivingWidget;
    }
  }
}
