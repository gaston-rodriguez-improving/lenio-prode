import React from "react";
import { PageFooter } from "@demo/design-system";

interface FooterProps {
  className?: string;
  dark?: boolean;
}

export function Footer(props: React.PropsWithChildren<FooterProps>) {
  return (
    <PageFooter className={props.className} dark={props.dark}>
      {props.children}
    </PageFooter>
  );
}
