import Tabs from "@/components/core/tabs";

const items = [
  { id: "overview", name: "Overview", content: "A summary of your account and recent activity." },
  { id: "billing", name: "Billing", content: "Plans, invoices and payment methods." },
  { id: "team", name: "Team", content: "People who can see and edit this project." },
];

export default function PillExample() {
  return (
    <div className="flex w-full justify-center p-4">
      <Tabs items={items} variant="pill" fullWidth />
    </div>
  );
}
