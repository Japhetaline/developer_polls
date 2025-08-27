import type * as CSS from "csstype";

declare module "clsx" {
  type CSSProperties = CSS.Properties<string | number>;

  interface ClassValue extends CSSProperties {}
}
