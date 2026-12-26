import type { ReactNode } from "react";

/**
 * A length of tape with its text punched through it. The text is ordinary
 * text in the Leader face; the blank tape either side is the same face's
 * spaces, so the feed holes always line up.
 */
export default function Strip({
  as: Tag = "span",
  size,
  cut = true,
  children,
}: {
  as?: "h2" | "h3" | "span";
  size: "hero" | "section" | "project" | "entry";
  /** Ends in a square cut. Off when the tape carries on into a drawing. */
  cut?: boolean;
  children: ReactNode;
}) {
  return (
    <Tag className={`strip size-${size} ${cut ? "cut" : ""}`}>
      <span>{children}</span>
    </Tag>
  );
}
