"use client";

import { Search } from "lucide-react";
import { useState } from "react";

export default function TopbarSearch() {
  const [query, setQuery] = useState<string>("");

  const handleSearch = (event: React.ChangeEvent<HTMLInputElement>) => {
    setQuery(event.target.value);
  };

  return (
    <form className="search-component border border-neutral-300 rounded-full w-full h-max relative isolate">
      <Search size={18} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-neutral-300" />
      <input
        type="search"
        placeholder="Search..."
        value={query}
        onChange={handleSearch}
        className="pl-10 pr-4 py-2 w-full rounded-full"
      />
    </form>
  );
}
