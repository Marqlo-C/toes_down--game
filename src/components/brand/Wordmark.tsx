import Image from "next/image";

interface WordmarkProps {
  /** Heading level to render — `h1` on the home screen, `h2` elsewhere. */
  as?: "h1" | "h2";
  /** Extra classes appended to the base `title-logo` styles. */
  className?: string;
}

/** "Toes Down!" with the toe image standing in for the "o". */
export default function Wordmark({ as: Heading = "h1", className = "" }: WordmarkProps) {
  return (
    <Heading className={`title-logo title-logo-with-toe ${className}`.trim()} aria-label="Toes Down!">
      <span aria-hidden="true">T</span>
      <span aria-hidden="true" className="title-o-toe">
        <Image src="/images/o-toe.png" alt="" width={96} height={96} className="title-o-toe-img" priority />
      </span>
      <span aria-hidden="true">es Down!</span>
    </Heading>
  );
}
