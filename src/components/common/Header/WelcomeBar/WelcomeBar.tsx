import React from "react";
import Image from "next/image";
import Link from "next/link";
import { WelcomeBar as DsWelcomeBar } from "@demo/design-system";

interface WelcomeBarProps {
  title: string;
  deadlinePre?: string;
  deadlinePost?: string;
  prodeEnd?: string | null;
  subtitle?: React.ReactNode;
  children?: React.ReactNode;
}

function formatDeadline(iso: string): string {
  return new Date(iso).toLocaleDateString("es", {
    day: "numeric",
    month: "long",
  });
}

export function WelcomeBar({
  title,
  deadlinePre,
  deadlinePost,
  prodeEnd,
  subtitle,
  children,
}: WelcomeBarProps) {
  return (
    <DsWelcomeBar
      logo={
        /* Trophy logo navigates back to the landing page. */
        <Link href="/" className="flex-shrink-0" aria-label="Prode">
          <Image
            src="/wc2026-trophy.png"
            alt=""
            aria-hidden="true"
            width={115}
            height={289}
            className="!h-[54px] !w-auto max-[640px]:!h-[44px]"
          />
        </Link>
      }
      title={title}
      subtitle={
        subtitle ??
        (prodeEnd ? (
          <>
            {deadlinePre}{" "}
            <span className="font-bold text-[#FFCA30]">
              {formatDeadline(prodeEnd)}
            </span>{" "}
            {deadlinePost}
          </>
        ) : null)
      }
    >
      {children}
    </DsWelcomeBar>
  );
}
