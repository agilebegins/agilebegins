import Image from "next/image";
import Link from "next/link";

export function AuthHeader() {
  return (
    <div className="mb-2 flex justify-center">
      <Link href="/" className="flex shrink-0 items-center gap-2" aria-label="AgileBegins home">
        <Image
          src="/logos/agilebegins-primary-mono-icon.svg"
          alt="AgileBegins"
          width={32}
          height={32}
          priority
          className="h-8 w-8 bg-brand-lime p-1 rounded-sm"
        />
        <span className="font-display-hero text-xl uppercase leading-none tracking-wide text-ink">
          AgileBegins
        </span>
      </Link>
    </div>
  );
}
