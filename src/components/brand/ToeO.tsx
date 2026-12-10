import Image from "next/image";

/**
 * The toe that stands in for the "o" in "toes". Sized in `em`, so it matches
 * whatever text it sits in. Decorative: put the real word in the parent's
 * `aria-label` so screen readers still read "Toes".
 */
export default function ToeO() {
  return (
    <span aria-hidden="true" className="toe-o">
      <Image src="/images/o-toe.png" alt="" width={96} height={96} priority />
    </span>
  );
}
