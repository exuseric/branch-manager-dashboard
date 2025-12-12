"use client";

import Link from "next/link";
import { useState } from "react";

export default function TopbarNav() {
  const [active, setActive] = useState<number>(0);

  const menu = [
    {
      id: 0,
      title: "Lead Management",
      url: "#",
      active: true,
    },
    {
      id: 1,
      title: "Marketing Automation",
      url: "#",
      active: false,
    },
    {
      id: 2,
      title: "Campaigns",
      url: "#",
      active: false,
    },
    {
      id: 3,
      title: "Studio",
      url: "#",
      active: false,
    },
  ];
  return (
    <nav className="flex flex-col md:flex-row md:justify-start md:items-end h-full gap-x-2">
      {menu.map((item) => (
        <Link
          key={item.id}
          href={item.url}
          data-active={item.id === active}
          onClick={() => setActive(item.id)}
          className="flex items-center md:justify-center min-w-24 h-16 px-4 border-b-4 border-b-transparent data-[active=true]:border-b-primary data-[active=true]:text-primary data-[active=true]:font-semibold"
        >
          {item.title}
        </Link>
      ))}
    </nav>
  );
}
