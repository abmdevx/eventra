import { cn } from "../../utils/cn";

/** Standard page width and horizontal padding. */
export default function Container({ className, children, as: Tag = "div" }) {
  return <Tag className={cn("mx-auto w-full max-w-6xl px-4 sm:px-6", className)}>{children}</Tag>;
}
