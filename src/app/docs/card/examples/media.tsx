"use client";

import { Card, CardDescription, CardFooter, CardHeader, CardMedia, CardTitle } from "../card";

const posts = [
  { title: "Designing for dark mode", tag: "Design", from: "from-indigo-500", to: "to-fuchsia-500" },
  { title: "Faster pages with less code", tag: "Engineering", from: "from-emerald-500", to: "to-sky-500" },
  { title: "What we learned shipping weekly", tag: "Culture", from: "from-amber-500", to: "to-rose-500" },
];

export default function MediaExample() {
  return (
    <div className="mx-auto grid w-full max-w-4xl gap-4 p-4 sm:grid-cols-3">
      {posts.map((p) => (
        <Card key={p.title} asChild interactive>
          <a href="#">
            <CardMedia>
              <div className={`aspect-[16/10] bg-gradient-to-br ${p.from} ${p.to}`} />
            </CardMedia>
            <CardHeader>
              <CardTitle className="leading-snug">{p.title}</CardTitle>
              <CardDescription>Read the story in five minutes.</CardDescription>
            </CardHeader>
            <CardFooter className="justify-between text-xs text-muted-foreground">
              <span className="rounded-full border px-2 py-0.5">{p.tag}</span>
              <span className="whitespace-nowrap">5 min</span>
            </CardFooter>
          </a>
        </Card>
      ))}
    </div>
  );
}
