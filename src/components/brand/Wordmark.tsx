import ToeO from "@/components/brand/ToeO";

interface WordmarkProps {
  /** Heading level — `h1` on the home screen, `h2` elsewhere. */
  as?: "h1" | "h2";
  size?: "lg" | "sm";
}

/** 3D "toes down" logo, with the toe image standing in for the "o". */
export default function Wordmark({ as: Heading = "h1", size = "lg" }: WordmarkProps) {
  return (
    <Heading className={size === "sm" ? "wordmark wordmark--sm" : "wordmark"} aria-label="Toes Down">
      <span aria-hidden="true">t</span>
      <ToeO />
      <span aria-hidden="true">es down</span>
    </Heading>
  );
}
