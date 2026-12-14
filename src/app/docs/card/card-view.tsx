"use client";

import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "./card";

const field =
  "h-9 w-full rounded-md border border-input bg-background px-3 text-sm shadow-xs outline-none transition-[color,box-shadow] placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50";
const primary =
  "inline-flex h-9 w-full items-center justify-center rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground shadow-xs outline-none transition-colors hover:bg-primary/90 focus-visible:ring-[3px] focus-visible:ring-ring/50";
const outline =
  "inline-flex h-9 w-full items-center justify-center rounded-md border bg-background px-4 text-sm font-medium shadow-xs outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50";

export default function CardView() {
  return (
    <div className="flex w-full justify-center p-4">
      <Card className="w-full max-w-sm">
        <CardHeader>
          <CardTitle>Login to your account</CardTitle>
          <CardDescription>Enter your email below to login to your account</CardDescription>
          <CardAction>
            <a href="#" className="text-sm font-medium underline-offset-4 hover:underline">Sign Up</a>
          </CardAction>
        </CardHeader>
        <CardContent>
          <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
            <div className="space-y-2">
              <label htmlFor="card-email" className="text-sm font-medium">Email</label>
              <input id="card-email" type="email" placeholder="m@example.com" className={field} />
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label htmlFor="card-password" className="text-sm font-medium">Password</label>
                <a href="#" className="text-xs text-muted-foreground underline-offset-4 hover:underline">Forgot your password?</a>
              </div>
              <input id="card-password" type="password" className={field} />
            </div>
          </form>
        </CardContent>
        <CardFooter className="flex-col gap-2">
          <button type="submit" className={primary}>Login</button>
          <button type="button" className={outline}>Login with Google</button>
        </CardFooter>
      </Card>
    </div>
  );
}
