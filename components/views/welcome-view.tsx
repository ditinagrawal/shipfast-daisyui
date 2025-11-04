import { IconShip } from "@tabler/icons-react";
import Image from "next/image";
import Link from "next/link";

import { WelcomeForm } from "@/components/auth/welcome-form";

export const WelcomeView = () => {
  return (
    <div className="grid h-screen lg:grid-cols-2">
      {/* Left side */}
      <div className="hidden px-16 py-10 lg:block">
        <div className="flex h-full flex-col justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="bg-primary text-primary-foreground flex aspect-square size-9 items-center justify-center rounded-lg">
              <IconShip className="size-7" />
            </div>
            <div className="grid flex-1 text-left leading-tight">
              <span className="truncate text-xl font-medium">Shipfast</span>
            </div>
          </Link>
          <Image
            src="/welcome.svg"
            alt="Welcome"
            width={500}
            height={500}
            priority
          />
          <div className="text-base-content mt-8 text-base">
            Shipfast is an open source SaaS starter kit built with Next.js and
            Drizzle ORM. Build products lightning fast!
          </div>
        </div>
      </div>
      {/* Right side */}
      <div className="bg-base-200 flex items-center justify-center">
        <div className="w-full max-w-lg rounded-3xl p-6 md:p-8 md:px-12 md:py-18">
          <div className="mb-8 flex flex-col items-start justify-center gap-4">
            <div className="space-y-1 md:space-y-2">
              <Link href="/">
                <IconShip className="mb-3 size-7" />
              </Link>
              <h1 className="text-base-content text-xl font-bold md:text-2xl">
                Glad you&apos;re here!
              </h1>
            </div>
            <div className="text-base-secondary">
              We are excited to have you on board. Just a few more steps and
              you&apos;ll be good to go.
            </div>
          </div>
          <WelcomeForm />
        </div>
      </div>
    </div>
  );
};
