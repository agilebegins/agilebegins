'use client';

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { User } from "lucide-react";
import { SiDiscord } from "react-icons/si";
import Image from "next/image";
import { apiFetch } from "@/lib/clientFetch";
import { onAuthChanged } from "@/lib/authEvents";
import CompleteProfileCallout from "@/components/CompleteProfileCallout";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Jams & Sessions", href: "/jams-sessions" },
  { label: "Our Purpose", href: "/purpose" },
  { label: "College HQs", href: "/college-hqs" },
  { label: "Student Pros", href: "/student-pros" },
];

const tickerText =
  "✦ BY STUDENTS, FOR STUDENTS ✦ ZERO SYLLABUS • PURE HUSTLE ✦ PROS AT WORK ✦ OGS IN CHARGE ✦ PEER JAMS & CAMPUS HQS ✦ BUILD IN PUBLIC ✦ SHIP REAL DROPS ✦";

export default function Navbar() {
  const pathname = usePathname();
  const [user, setUser] = useState<{
    id?: string;
    email?: string;
    name?: string;
    profileCompleted: boolean;
  } | null>(null);
  const loginHref = `/login?next=${encodeURIComponent(pathname || "/")}`;

  useEffect(() => {
    let isMounted = true;

    async function checkAuth() {
      try {
        const res = await apiFetch("/api/auth/me");
        if (res.ok) {
          const body = (await res.json()) as {
            user?: {
              id?: string;
              email?: string;
              name?: string;
              profileCompleted?: boolean;
            };
          };
          if (isMounted) {
            setUser(
              body.user
                ? {
                    ...body.user,
                    profileCompleted: body.user.profileCompleted ?? true,
                  }
                : null
            );
          }
        } else {
          if (isMounted) {
            setUser(null);
          }
        }
      } catch {
        if (isMounted) {
          setUser(null);
        }
      }
    }

    checkAuth();
    const unsubscribe = onAuthChanged(() => {
      checkAuth();
    });

    return () => {
      isMounted = false;
      unsubscribe();
    };
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-surface/95 backdrop-blur-xl border-b-2 border-border-dark">
            <div className="w-full overflow-hidden bg-ink text-white/80 border-b-2 border-border-dark py-1 flex items-center select-none group">
        <div className="flex w-max animate-marquee [animation-duration:45s] group-hover:[animation-play-state:paused]">
          <div className="flex shrink-0 items-center gap-6 pr-6 whitespace-nowrap font-label-mono-sm text-[11px] tracking-widest">
            <span>{tickerText}</span>
            <span>{tickerText}</span>
          </div>
          <div
            aria-hidden="true"
            className="flex shrink-0 items-center gap-6 pr-6 whitespace-nowrap font-label-mono-sm text-[11px] tracking-widest"
          >
            <span>{tickerText}</span>
            <span>{tickerText}</span>
          </div>
        </div>
      </div>

      <div className="h-20 w-full px-gutter flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Link href="/" className="flex items-center gap-2.5 group" aria-label="AgileBegins home">
              <Image
                src="/logos/main-icon.png"
                alt="AgileBegins"
                width={32}
                height={32}
                className="h-8 w-8"
              />
            <div className="flex flex-col">
              <div className="flex items-center gap-1.5">
                <span className="font-display-hero text-2xl tracking-wide text-ink uppercase leading-none">
                  AGILEBEGINS
                </span>
                
              </div>
              {/* <span className="font-label-mono-sm text-[10px] text-on-surface-variant tracking-wider uppercase">
                ARCHITECTING OPEN Source CULTURE
              </span> */}
            </div>
          </Link>
        </div>
        <nav className="hidden lg:flex items-center gap-space-sm">
          {navLinks.map((link) => {
            const isActive = link.href === "/" ? pathname === "/" : pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`px-3 py-1.5 rounded transition-all font-body-md ${isActive ? "text-ink font-semibold" : "text-on-surface-variant hover:text-ink"}`}
                aria-current={isActive ? "page" : undefined}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>
        <div className="flex items-center gap-space-md">
          <a
            href="https://discord.gg/MBEkgk7Kp"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Join our Discord community"
            className="inline-flex h-10 w-10 items-center justify-center rounded border-2 border-border-dark bg-brand-lime p-0 text-ink shadow-[4px_4px_0px_#000000] transition-all hover:translate-x-[1px] hover:translate-y-[1px] hover:bg-brand-blue hover:text-white hover:shadow-[3px_3px_0px_#000000] active:translate-x-[2px] active:translate-y-[2px] active:shadow-[1px_1px_0px_#000000] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink lg:h-auto lg:w-auto lg:gap-2 lg:px-5 lg:py-2.5"
          >
            <SiDiscord size={18} />
            <span className="hidden font-headline-ui-sm text-sm font-extrabold uppercase tracking-wide text-ink lg:inline">
              Join Discord
            </span>
          </a>
          {user ? (
            <div className="relative">
              <Link
                href="/profile"
                aria-label="Profile"
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded border-2 border-border-dark bg-brand-blue text-brand-blue-light shadow-[2px_2px_0px_#000000] transition-colors hover:bg-brand-blue hover:text-white sm:h-10 sm:w-auto sm:gap-2 sm:px-3"
              >
                <User size={18} strokeWidth={2} />
              </Link>
              {user.id && (
                <CompleteProfileCallout
                  userId={user.id}
                  profileCompleted={user.profileCompleted}
                  isOnProfilePage={pathname === "/profile"}
                />
              )}
            </div>
          ) : (
            <Link
              href={loginHref}
              aria-label="Log in"
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded border-2 border-border-dark bg-brand-blue text-white shadow-[2px_2px_0px_#000000] transition-colors hover:bg-brand-lime hover:text-ink sm:h-10 sm:w-auto sm:gap-2 sm:px-3"
            >
              <User size={18} strokeWidth={2} />
              <span className="hidden font-label-mono-bold text-xs uppercase sm:inline">
                Log in
              </span>
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
