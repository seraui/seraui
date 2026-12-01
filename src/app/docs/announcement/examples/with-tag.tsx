import { Announcement } from "../announcement";

export default function AnnouncementTag() {
  return (
    <div className="flex flex-col items-center gap-3">
      <Announcement tag="New" href="#">Dark mode is now available</Announcement>
      <Announcement tag="Beta" variant="info" href="#">Try the AI assistant</Announcement>
      <Announcement tag="v2.0" variant="gradient" href="#">See what&apos;s new</Announcement>
    </div>
  );
}
