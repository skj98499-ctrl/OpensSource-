"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import ThemeToggle from "@/components/ui/ThemeToggle";

const Navbar = () => {
  const pathname = usePathname();

  const isActive = (path: string) => {
    if (path === "/") {
      return pathname === "/";
    }

    return pathname.startsWith(path);
  };

  return (
    <nav
      className="
        sticky
        top-0
        z-50
        border-b
        border-gray-200
        bg-white/95
        backdrop-blur-md
        transition-colors
        duration-200

        dark:border-gray-800
        dark:bg-gray-950/95
      "
    >
      <div
        className="
          mx-auto
          flex
          min-h-16
          max-w-7xl
          items-center
          justify-between
          gap-4
          px-4
          py-3

          sm:px-6
        "
      >
        {/* LOGO */}

        <Link
          href="/"
          className="
            min-w-0
            shrink-0
            text-lg
            font-bold
            tracking-tight
            text-gray-900
            transition-colors
            hover:text-gray-600
            focus:outline-none
            focus:ring-2
            focus:ring-gray-900
            focus:ring-offset-2

            dark:text-white
            dark:hover:text-gray-300
            dark:focus:ring-white
            dark:focus:ring-offset-gray-950

            sm:text-xl
          "
        >
          <span className="hidden sm:inline">
            Open Source Explorer
          </span>

          <span className="sm:hidden">
            OS Explorer
          </span>
        </Link>

        {/* NAVIGATION */}

        <div
          className="
            flex
            items-center
            gap-1
            sm:gap-2
          "
        >
          <Link
            href="/"
            className={`
              rounded-lg
              px-2.5
              py-2
              text-sm
              font-medium
              transition-colors

              focus:outline-none
              focus:ring-2
              focus:ring-gray-900
              focus:ring-offset-2

              dark:focus:ring-white
              dark:focus:ring-offset-gray-950

              sm:px-3
              ${
                isActive("/")
                  ? `
                    bg-gray-100
                    text-gray-900

                    dark:bg-gray-800
                    dark:text-white
                  `
                  : `
                    text-gray-600
                    hover:bg-gray-100
                    hover:text-gray-900

                    dark:text-gray-400
                    dark:hover:bg-gray-800
                    dark:hover:text-white
                  `
              }
            `}
          >
            Home
          </Link>

          <Link
            href="/projects"
            className={`
              rounded-lg
              px-2.5
              py-2
              text-sm
              font-medium
              transition-colors

              focus:outline-none
              focus:ring-2
              focus:ring-gray-900
              focus:ring-offset-2

              dark:focus:ring-white
              dark:focus:ring-offset-gray-950

              sm:px-3
              ${
                isActive("/projects")
                  ? `
                    bg-gray-100
                    text-gray-900

                    dark:bg-gray-800
                    dark:text-white
                  `
                  : `
                    text-gray-600
                    hover:bg-gray-100
                    hover:text-gray-900

                    dark:text-gray-400
                    dark:hover:bg-gray-800
                    dark:hover:text-white
                  `
              }
            `}
          >
            Projects
          </Link>

          <Link
            href="/saved"
            className={`
              rounded-lg
              px-2.5
              py-2
              text-sm
              font-medium
              transition-colors

              focus:outline-none
              focus:ring-2
              focus:ring-gray-900
              focus:ring-offset-2

              dark:focus:ring-white
              dark:focus:ring-offset-gray-950

              sm:px-3
              ${
                isActive("/saved")
                  ? `
                    bg-gray-100
                    text-gray-900

                    dark:bg-gray-800
                    dark:text-white
                  `
                  : `
                    text-gray-600
                    hover:bg-gray-100
                    hover:text-gray-900

                    dark:text-gray-400
                    dark:hover:bg-gray-800
                    dark:hover:text-white
                  `
              }
            `}
          >
            Saved
          </Link>

          {/* THEME */}

          <div
            className="
              ml-1
              border-l
              border-gray-200
              pl-2

              dark:border-gray-800

              sm:ml-2
              sm:pl-3
            "
          >
            <ThemeToggle />
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;