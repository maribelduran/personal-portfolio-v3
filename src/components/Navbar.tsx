"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";


interface NavItem {
    label: string;
    href: string;
    submenu?: NavItem[];
}

const NAV_ITEMS: NavItem[] = [
    { label: "Home", href: "/" },
    { label: "About Me", href: "/about", submenu: [{ label: "Mission", href: "/about/mission" }, { label: "Values", href: "/about/values" }] },
    { label: "Hobbies", href: "/hobbies", submenu: [{ label: "Travels", href: "/hobbies/travels" }, { label: "Runs", href: "/hobbies/runs" }, { label: "Hikes", href: "/hobbies/hikes" }, { label: "Music Events", href: "/hobbies/musicevents" }, { label: "Reading", href: "/hobbies/reading" }, { label: "Writing", href: "/hobbies/writing" }] },
    { label: "Giving Back", href: "/givingback", submenu: [{ label: "Mentorship", href: "/givingback/mentorship" }, { label: "Volunteering", href: "/givingback/volunteering" }, { label: "Fundraising", href: "/givingback/fundraising" }, { label: "Donations", href: "/givingback/donations" }] },
    { label: "Career", href: "/career", submenu: [{ label: "My Story", href: "/career/mystory" }, { label: "Tech Blogs", href: "/career/techblogs" }, { label: "Hacking On", href: "/career/hackingon" }, { label: "Toolbox", href: "/career/toolbox" }] },
    { label: "Contact", href: "/contact" },
];



export default function Navbar() {
    const pathname = usePathname();
    const languageLinks: Partial<
        Record<string, { href: string; lang: "en" | "es"; label: string }>
    > = {
        "/": {
            href: "/es", lang: "es", label: "Español",
        },
        "/es": {
            href: "/", lang: "en", label: "English",
        },
        "/about/mission": {
            href: "/es/about/mission", lang: "es", label: "Español",
        },
        "/es/about/mission": {
            href: "/about/mission", lang: "en", label: "English",
        },
        "/about/values": {
            href: "/es/about/values", lang: "es", label: "Español",
        },
        "/es/about/values": {
            href: "/about/values", lang: "en", label: "English",
        },
    };

    const languageLink = languageLinks[pathname];
    const [isOpen, setIsOpen] = useState(false);
    const [openMenu, setOpenMenu] = useState<string | null>(null);
    const [openMobileMenu, setOpenMobileMenu] = useState<string | null>(null);

    const isSpanish = pathname === "/es" || pathname.startsWith("/es/");

    function localizedHref(englishHref: string) {
        const translation = languageLinks[englishHref];

        return isSpanish && translation?.lang === "es"
            ? translation.href
            : englishHref;
    }

    return (
        <header className="sticky top-0 z-50 w-full border-b border-gray-200 bg-white/80 backdrop-blur-md dark:border-gray-800 dark:bg-gray-950/80">
            <nav
                aria-label="Main Navigation"
                className="mx-auto flex items-center justify-between px-4 py-4 sm:px-6"
            >
                {/* Brand / Logo */}
                <Link
                    href="/"
                    className="text-xl font-bold tracking-tight text-gray-900 dark:text-white"
                    onClick={() => {
                        setIsOpen(false);
                        setOpenMobileMenu(null);
                    }}
                >
                    MARIBEL DURAN
                </Link>

                {/* Desktop Links */}
                <ul className="hidden items-center gap-8 md:flex">
                    {NAV_ITEMS.map((item) => {
                        const isActive = pathname === item.href;
                        return (
                            <li key={item.href} >

                                {item.submenu ? (
                                    <div className="relative group" onMouseEnter={() => setOpenMenu(item.href)} onMouseLeave={() => setOpenMenu(null)}>
                                        <button
                                            type="button"
                                            onClick={() => setOpenMenu((current) => current === item.href ? null : item.href)}

                                            aria-expanded={openMenu === item.href}
                                            aria-controls={`submenu-${item.href}`}
                                            className={`cursor-pointer text-base font-medium transition-colors ${isActive
                                                ? "text-blue-600 dark:text-blue-400"
                                                : "text-gray-600 hover:text-gray-900 dark:text-gray-300 dark:hover:text-white"
                                                }`}
                                        >
                                            {item.label}<span aria-hidden="true">
                                                {openMenu === item.href ? " ▴" : " ▾"}
                                            </span>
                                        </button>
                                        <div className={`absolute left-0 top-full z-50 w-48 pt-2 ${openMenu === item.href ? "block" : "hidden"
                                            }`}>

                                            <ul className="flex flex-col rounded-md bg-white shadow-lg dark:bg-gray-800" id={`submenu-${item.href}`} role="menu" aria-label={item.label}>
                                                {item.submenu.map((subItem) => (
                                                    <li key={subItem.href}>
                                                        <Link
                                                            onClick={() => setOpenMenu(null)}
                                                            href={localizedHref(subItem.href)}
                                                            className={`block px-4 py-2 text-base text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-700`}
                                                        >
                                                            {subItem.label}
                                                        </Link>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    </div>
                                ) : (
                                    <Link
                                        href={localizedHref(item.href)}
                                        className={`text-base font-medium transition-colors ${isActive
                                            ? "text-blue-600 dark:text-blue-400"
                                            : "text-gray-600 hover:text-gray-900 dark:text-gray-300 dark:hover:text-white"
                                            }`}
                                    >
                                        {item.label}

                                    </Link>
                                )}
                            </li>
                        );
                    })}
                    {languageLink && (
                        <li>
                            <div
                                role="group"
                                aria-label="English / Español"
                                className="inline-flex rounded-full border border-blue-700 p-0.5"
                            >
                                {(["en", "es"] as const).map((lang) => {
                                    const isCurrent = lang !== languageLink.lang;
                                    const label = lang === "en" ? "English" : "Español";
                                    const segmentClass =
                                        "inline-flex min-h-11 min-w-11 items-center justify-center rounded-full text-sm font-semibold";

                                    return isCurrent ? (
                                        <span
                                            key={lang}
                                            lang={lang}
                                            aria-current="true"
                                            aria-label={label}
                                            className={`${segmentClass} bg-blue-700 text-white`}
                                        >
                                            {lang.toUpperCase()}
                                        </span>
                                    ) : (
                                        <Link
                                            key={lang}
                                            href={languageLink.href}
                                            lang={lang}
                                            hrefLang={lang}
                                            aria-label={label}
                                            className={`${segmentClass} text-blue-700 hover:bg-blue-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700`}
                                        >
                                            {lang.toUpperCase()}
                                        </Link>
                                    );
                                })}
                            </div>
                        </li>
                    )}
                </ul>

                {/* Mobile Hamburger Button */}
                <button
                    type="button"
                    onClick={() => {
                        setIsOpen(!isOpen);
                        setOpenMobileMenu(null);
                    }}
                    aria-expanded={isOpen}
                    aria-label="Toggle navigation menu"
                    className="cursor-pointer inline-flex items-center justify-center rounded-md p-2 text-gray-700 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 md:hidden dark:text-gray-200 dark:hover:bg-gray-800"
                >
                    <span className="sr-only">Open main menu</span>
                    {isOpen ? (
                        <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    ) : (
                        <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                        </svg>
                    )}
                </button>
            </nav>

            {/* Mobile Dropdown Menu */}
            {
                isOpen && (
                    <div className="border-t border-gray-200 bg-white px-4 pb-4 pt-2 md:hidden dark:border-gray-800 dark:bg-gray-950">
                        <ul className="flex flex-col space-y-2">
                            {NAV_ITEMS.map((item) => {
                                const isActive = pathname === item.href;
                                return (
                                    <li key={item.href}>

                                        {item.submenu ? (
                                            <div className="relative">
                                                <button
                                                    type="button"
                                                    aria-expanded={openMobileMenu === item.href}
                                                    aria-controls={`mobile-submenu-${item.href}`}
                                                    className={`block cursor-pointer w-full text-left rounded-md px-3 py-2 text-base font-medium ${isActive
                                                        ? "bg-blue-50 text-blue-600 dark:bg-blue-950/50 dark:text-blue-400"
                                                        : "text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800"
                                                        }`}
                                                    onClick={() => setOpenMobileMenu((current) => current === item.href ? null : item.href)}
                                                >
                                                    {item.label}<span aria-hidden="true">
                                                        {openMobileMenu === item.href ? " ▴" : " ▾"}
                                                    </span>
                                                </button>
                                                <ul id={`mobile-submenu-${item.href}`} className="ml-4 mt-1 space-y-1" hidden={openMobileMenu !== item.href} aria-label={item.label}>
                                                    {item.submenu.map((subItem) => (
                                                        <li key={subItem.href}>
                                                            <Link
                                                                onClick={() => {
                                                                    setOpenMobileMenu(null);
                                                                    setIsOpen(false);
                                                                }}
                                                                href={localizedHref(subItem.href)}
                                                                className={`block px-4 py-2 text-base text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-700`}
                                                            >
                                                                {subItem.label}
                                                            </Link>
                                                        </li>
                                                    ))}
                                                </ul>
                                            </div>
                                        ) : (
                                            <Link
                                                href={localizedHref(item.href)}
                                                onClick={() => {
                                                    setIsOpen(false);
                                                    setOpenMobileMenu(null);
                                                }}
                                                className={`block rounded-md px-3 py-2 text-base font-medium ${isActive
                                                    ? "bg-blue-50 text-blue-600 dark:bg-blue-950/50 dark:text-blue-400"
                                                    : "text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800"
                                                    }`}
                                            >
                                                {item.label}
                                            </Link>
                                        )}
                                    </li>
                                );
                            })}
                            {languageLink && (
                                <li>
                                    <div
                                        role="group"
                                        aria-label="English / Español"
                                        className="inline-flex rounded-full border border-blue-700 p-0.5"
                                    >
                                        {(["en", "es"] as const).map((lang) => {
                                            const isCurrent = lang !== languageLink.lang;
                                            const label = lang === "en" ? "English" : "Español";
                                            const segmentClass =
                                                "inline-flex min-h-11 min-w-11 items-center justify-center rounded-full text-sm font-semibold";

                                            return isCurrent ? (
                                                <span
                                                    key={lang}
                                                    lang={lang}
                                                    aria-current="true"
                                                    aria-label={label}
                                                    className={`${segmentClass} bg-blue-700 text-white`}
                                                >
                                                    {lang.toUpperCase()}
                                                </span>
                                            ) : (
                                                <Link
                                                    key={lang}
                                                    href={languageLink.href}
                                                    lang={lang}
                                                    aria-label={label}
                                                    onClick={() => {
                                                        setIsOpen(false);
                                                        setOpenMobileMenu(null);
                                                    }}
                                                    className={`${segmentClass} text-blue-700 hover:bg-blue-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700`}
                                                >
                                                    {lang.toUpperCase()}
                                                </Link>
                                            );
                                        })}
                                    </div>
                                </li>
                            )}
                        </ul>
                    </div>
                )
            }
        </header >
    );
}
