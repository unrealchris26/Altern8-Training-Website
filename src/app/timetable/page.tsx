import type { Metadata } from "next";
import { SiteHeader } from "@/components/site-header";
import { TimetableBrowse } from "@/components/timetable";
import { TimetableBooking } from "@/components/timetable-booking";
import { NewToAltern8 } from "@/components/timetable-sections";

export const metadata: Metadata = {
  title: "Class Timetable | Altern8 Training",
  description:
    "Coached indoor and outdoor sessions in St Ives Chase, six days a week. Find a class time that suits you.",
};

export default function TimetablePage() {
  return (
    <main className="relative isolate overflow-clip bg-[#111111]">
      <SiteHeader />
      <div className="font-inter leading-[normal] text-[#F5F3EE]">
        <TimetableBrowse />
        <TimetableBooking />
        <NewToAltern8 />
      </div>
    </main>
  );
}
