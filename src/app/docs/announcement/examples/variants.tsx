import { Announcement } from "../announcement";

export default function AnnouncementVariants() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <Announcement href="#">New feature added</Announcement>
      <Announcement variant="success" href="#">Update successful</Announcement>
      <Announcement variant="warning" href="#">Scheduled maintenance</Announcement>
      <Announcement variant="error" href="#">Service disruption</Announcement>
      <Announcement variant="info" href="#">For your information</Announcement>
      <Announcement variant="gradient" href="#">Announcing Sera UI 2.0</Announcement>
    </div>
  );
}
