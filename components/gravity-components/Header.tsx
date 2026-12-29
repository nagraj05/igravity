"use client";

import Link from "next/link";
import { SignedIn, SignedOut, UserButton } from "@clerk/nextjs";
import { Button } from "@/components/ui/button";
import { ModeToggle } from "@/components/mode-toggle";
import { LOGIN_URL, SIGNUP_URL } from "@/constants/app-routes";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-8">
        <Link href="/" className="text-xl font-semibold tracking-tight">
          Gravity
        </Link>

        <div className="flex items-center gap-1 sm:gap-2">
          <ModeToggle />
          <SignedOut>
            <Button asChild variant="ghost">
              <Link href={LOGIN_URL}>Sign in</Link>
            </Button>
            <Button asChild variant="outline">
              <Link href={SIGNUP_URL}>Sign up</Link>
            </Button>
          </SignedOut>
          <SignedIn>
            <UserButton />
          </SignedIn>
        </div>
      </div>
    </header>
  );
}
