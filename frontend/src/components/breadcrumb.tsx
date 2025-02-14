import Link from "next/link";
import React from "react";

type BreadcrumbItem = {
  name: string;
  href: string;
  disabled?: boolean; 
};

type BreadcrumbProps = {
  links: BreadcrumbItem[];
};

export default function Breadcrumb({ links }: BreadcrumbProps) {
  return (
    <div className="w-full max-w-6xl mx-auto">
      <ol className="flex items-center whitespace-nowrap">
        {links.map((link, index) => {
          const isLast = index === links.length - 1;

          return (
            <li key={index} className="inline-flex items-center">
              {link.disabled ? (
                <span className="text-sm text-gray-400 dark:text-neutral-500 cursor-not-allowed">
                  {link.name}
                </span>
              ) : (
                <Link
                  className="flex items-center text-sm text-gray-500 hover:text-blue-600 focus:outline-none focus:text-blue-600 dark:text-neutral-500 dark:hover:text-blue-500 dark:focus:text-blue-500"
                  href={link.href}
                >
                  {link.name}
                </Link>
              )}

              {!isLast && (
                <svg
                  className="shrink-0 mx-2 size-4 text-gray-400 dark:text-neutral-600"
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="m9 18 6-6-6-6"></path>
                </svg>
              )}
            </li>
          );
        })}
      </ol>
    </div>
  );
}
