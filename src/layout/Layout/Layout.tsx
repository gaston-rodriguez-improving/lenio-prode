import React from "react";
import { PageLayout } from "@demo/design-system";

interface LayoutProps {
  className?: string;
  dark?: boolean;
}

export function Layout(props: React.PropsWithChildren<LayoutProps>) {
  return (
    <PageLayout
      className={props.className}
      dark={props.dark}
      backgroundImage={props.dark ? "/bg-trophy.png" : undefined}
    >
      {props.children}
    </PageLayout>
  );
}
