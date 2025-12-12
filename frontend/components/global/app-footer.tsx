import Link from "next/link";
import { Button } from "@/components/ui/button";

const links = [
  {
    title: "privacy policy",
    url: "#",
  },
  {
    title: "t&c",
    url: "#",
  },
  {
    title: "help",
    url: "#",
  },
];
export default function AppFooter() {
  return (
    <footer className="container">
      <div className="flex flex-col md:flex-row items-center justify-start gap-x-4 gap-y-8 bg-background rounded-md border border-neutral-200 p-4">
        <p>&copy;&nbsp;optimus&nbsp;{typeof window !== undefined && new Date().getFullYear()}. All Rights Reserved.</p>

        <nav className="flex flex-row items-center justify-start gap-x-2">
          {links.map((link) => (
            <Button asChild variant="ghost" className="text-primary" key={link.title}>
              <Link href={link.url}>{link.title}</Link>
            </Button>
          ))}
        </nav>
      </div>
    </footer>
  );
}
