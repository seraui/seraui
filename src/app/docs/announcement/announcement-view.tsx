import { Announcement, AnnouncementBanner } from "./announcement";

export default function AnnouncementView() {
  return (
    <div className="flex w-full flex-col items-center gap-8">
      <div className="w-full overflow-hidden rounded-lg border">
        <AnnouncementBanner
          variant="gradient"
          action={{ label: "Learn more", href: "#" }}
        >
          Sera UI 2.0 is here, with 40 new components.
        </AnnouncementBanner>
        <div className="flex flex-col items-center gap-4 px-6 py-12 text-center">
          <Announcement tag="New" href="#">
            Introducing the Toast component
          </Announcement>
          <p className="max-w-md text-3xl font-semibold tracking-tight text-title">
            Build beautiful interfaces faster
          </p>
        </div>
      </div>
    </div>
  );
}
