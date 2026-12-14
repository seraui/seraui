"use client";

import { MasonryGrid } from "../masonary";

const notes = [
  { title: "Ship small", text: "Release often. Small changes are easy to check and easy to undo." },
  { title: "Write it down", text: "A short note today saves a long meeting next month. Keep decisions where the team can find them, and say why you made them, not only what you chose." },
  { title: "Name things well", text: "A good name removes a comment." },
  { title: "Test the edges", text: "Empty lists, long names, slow networks and small screens find most of the bugs before your users do." },
  { title: "Read the code", text: "Reading other people's code is the fastest way to learn what works." },
  { title: "Take breaks", text: "A walk fixes more bugs than another hour at the desk. Come back with fresh eyes and the answer is often obvious." },
];

export default function CardsExample() {
  return (
    <div className="w-full p-4">
      <MasonryGrid
        items={notes}
        columnWidth={200}
        gap={12}
        getKey={(n) => n.title}
        getRatio={(n) => 0.5 + n.text.length / 120}
        renderItem={(n) => (
          <div className="rounded-xl border bg-card p-4 text-card-foreground shadow-sm">
            <p className="font-semibold">{n.title}</p>
            <p className="mt-1 text-sm text-muted-foreground">{n.text}</p>
          </div>
        )}
      />
    </div>
  );
}
