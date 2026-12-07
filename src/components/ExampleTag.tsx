import type { ReactNode } from "react";
import s from "./ExampleTag.module.css";

/** A bordered mono tag: "EXAMPLE" on every illustrative figure, or a status such as "EARLY ACCESS". */
export default function ExampleTag({ children = "EXAMPLE", className = "" }: { children?: ReactNode; className?: string }) {
  return <span className={`${s.tag} ${className}`}>{children}</span>;
}
