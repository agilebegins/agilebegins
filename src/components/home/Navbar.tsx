
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, User, X } from "lucide-react";
import { SiDiscord } from "react-icons/si";
import Image from "next/image";
import { motion, AnimatePresence } from "motion/react";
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

const menuVariants = {
  closed: {
    height: 0,
    opacity: 0,
    transition: {
      duration: 0.25,
      ease: [0.4, 0, 1, 1] as const,
      when: "afterChildren" as const,
      staggerChildren: 0.025,
      staggerDirection: -1 as const,
    },
  },
  open: {
    height: "auto" as const,
    opacity: 1,
    transition: {
      duration: 0.4,
      ease: [0.22, 1, 0.36, 1] as const,
      when: "beforeChildren" as const,
      staggerChildren: 0.075,
      delayChildren: 0.12,
    },
  },
};

const itemVariants = {
  closed: {
    opacity: 0,
    y: -12,
  },
  open: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.3,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
};

export default function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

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
          if (isMounted) setUser(null);
        }
      } catch {
        if (isMounted) setUser(null);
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

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-surface/95 backdrop-blur-xl border-b-2 border-border-dark">
      <div className="h-20 w-full px-gutter flex items-center justify-between">

        {/* Brand Logo */}
        <div className="flex items-center gap-3">
          <Link
            href="/"
            className="flex items-center gap-2.5 group bg-brand-lime p-2 rounded-sm"
            aria-label="AgileBegins home"
          >
            <Image
              src="/logos/agilebegins-primary-mono-icon.svg"
              alt="AgileBegins"
              width={34}
              height={32}
            />
          </Link>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-space-sm">
          {navLinks.map((link) => {
            const isActive =
              link.href === "/"
                ? pathname === "/"
                : pathname === link.href;

            return (
              <Link
                key={link.href}
                href={link.href}
                className={`px-3 py-1.5 rounded transition-all font-body-md ${
                  isActive
                    ? "text-ink font-semibold"
                    : "text-on-surface-variant hover:text-ink"
                }`}
                aria-current={isActive ? "page" : undefined}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-space-md">

          {/* Discord */}
          <a
            href="https://discord.gg"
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

          {/* Desktop Profile / Login */}
          <div className="hidden lg:block">
            {user ? (
              <div className="relative">
                <Link
                  href="/profile"
                  aria-label="Profile"
                  className="flex h-10 items-center justify-center gap-2 rounded border-2 border-border-dark bg-brand-blue px-3 text-brand-blue-light shadow-[2px_2px_0px_#000000] transition-colors hover:bg-brand-blue hover:text-white"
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
                className="flex h-10 items-center justify-center gap-2 rounded border-2 border-border-dark bg-brand-blue px-3 text-white shadow-[2px_2px_0px_#000000] transition-colors hover:bg-brand-lime hover:text-ink"
              >
                <User size={18} strokeWidth={2} />
                <span className="font-label-mono-bold text-xs uppercase">
                  Log in
                </span>
              </Link>
            )}
          </div>

          {/* Mobile Menu Toggle */}
          <div className="relative lg:hidden">
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              className="flex h-10 w-10 items-center justify-center rounded border-2 border-border-dark bg-brand-blue text-white shadow-[2px_2px_0px_#000000] transition-colors hover:bg-brand-lime hover:text-ink"
            >
              {menuOpen ? (
                <X size={20} strokeWidth={2.5} />
              ) : (
                <Menu size={20} strokeWidth={2.5} />
              )}
            </button>

            {user?.id && !menuOpen && (
              <CompleteProfileCallout
                userId={user.id}
                profileCompleted={user.profileCompleted}
                isOnProfilePage={pathname === "/profile"}
              />
            )}
          </div>
        </div>
      </div>

      {/* Animated Mobile Menu */}
      <AnimatePresence initial={false}>
        {menuOpen && (
          <motion.div
            key="mobile-menu"
            variants={menuVariants}
            initial="closed"
            animate="open"
            exit="closed"
            className="overflow-hidden border-t-2 border-border-dark bg-surface shadow-[0px_8px_0px_#000000] lg:hidden"
          >
            <div className="flex flex-col gap-3 px-gutter py-5">

              {/* Staggered Navigation Links */}
              <motion.nav className="flex flex-col gap-1.5">
                {navLinks.map((link) => {
                  const isActive =
                    link.href === "/"
                      ? pathname === "/"
                      : pathname === link.href;

                  return (
                    <motion.div
                      key={link.href}
                      variants={itemVariants}
                    >
                      <Link
                        href={link.href}
                        onClick={() => setMenuOpen(false)}
                        className={`block rounded px-3 py-2 font-body-md transition-colors ${
                          isActive
                            ? "bg-brand-lime/30 font-semibold text-ink"
                            : "text-on-surface-variant hover:bg-black/5 hover:text-ink"
                        }`}
                        aria-current={isActive ? "page" : undefined}
                      >
                        {link.label}
                      </Link>
                    </motion.div>
                  );
                })}
              </motion.nav>

              {/* Divider */}
              <motion.div variants={itemVariants}>
                <hr className="my-1 border-border-dark/20" />
              </motion.div>

              {/* Profile / Login */}
              <motion.div variants={itemVariants}>
                {user ? (
                  <Link
                    href="/profile"
                    onClick={() => setMenuOpen(false)}
                    className="flex w-full items-center justify-center gap-2 rounded border-2 border-border-dark bg-brand-blue px-4 py-2.5 text-white shadow-[3px_3px_0px_#000000] transition-all hover:bg-brand-lime hover:text-ink"
                  >
                    <User size={18} strokeWidth={2} />
                    <span className="font-label-mono-bold text-xs uppercase">
                      {user.name ? `${user.name}'s Profile` : "Profile"}
                    </span>
                  </Link>
                ) : (
                  <Link
                    href={loginHref}
                    onClick={() => setMenuOpen(false)}
                    className="flex w-full items-center justify-center gap-2 rounded border-2 border-border-dark bg-brand-blue px-4 py-2.5 text-white shadow-[3px_3px_0px_#000000] transition-all hover:bg-brand-lime hover:text-ink"
                  >
                    <User size={18} strokeWidth={2} />
                    <span className="font-label-mono-bold text-xs uppercase">
                      Log in
                    </span>
                  </Link>
                )}
              </motion.div>

            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
