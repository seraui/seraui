"use client";

import { Card, CardAction, CardContent, CardDescription, CardHeader, CardTitle } from "../card";

const stats = [
  { label: "Revenue", value: "$45,231", change: "+20.1%", up: true },
  { label: "Subscribers", value: "2,350", change: "+180", up: true },
  { label: "Bounce rate", value: "32.4%", change: "-4.3%", up: false },
];

export default function StatsExample() {
  return (
    <div className="mx-auto grid w-full max-w-3xl gap-4 p-4 sm:grid-cols-3">
      {stats.map((s) => (
        <Card key={s.label} size="sm">
          <CardHeader>
            <CardDescription>{s.label}</CardDescription>
            <CardTitle className="text-2xl tabular-nums">{s.value}</CardTitle>
            <CardAction>
              <span className={`rounded-full border px-2 py-0.5 text-xs font-medium ${s.up ? "text-emerald-600 dark:text-emerald-400" : "text-rose-600 dark:text-rose-400"}`}>
                {s.change}
              </span>
            </CardAction>
          </CardHeader>
          <CardContent className="text-xs text-muted-foreground">Compared with last month</CardContent>
        </Card>
      ))}
    </div>
  );
}
