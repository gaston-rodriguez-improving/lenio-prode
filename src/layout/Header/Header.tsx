import React from "react";
import { PageHeader } from "@demo/design-system";

interface HeaderProps {
  className?: string;
}

export function Header(props: React.PropsWithChildren<HeaderProps>) {
  return <PageHeader className={props.className}>{props.children}</PageHeader>;
}
