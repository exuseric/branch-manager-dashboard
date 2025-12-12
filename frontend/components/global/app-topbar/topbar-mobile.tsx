import {
  Sheet,
  SheetTrigger,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
  SheetClose,
} from "@/components/ui/sheet";
import { Menu, ChevronLeft, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SidebarTrigger } from "@/components/global/app-sidebar/sidebar";
import TopbarNav from "./topbar-nav";
import TopbarNotification from "./topbar-notification";
import TopbarSearch from "./topbar-search";
import TopbarUserProfile from "./topbar-user-profile/topbar-user-profile";

export default function TopbarMobile() {
  return (
    <header className="bg-white w-full h-nav-height shadow-md sticky top-0 inset-x-0 z-50 block md:hidden">
      <div className="flex items-center justify-between gap-x-2 px-4 h-full">
        <SidebarTrigger />
        <Sheet>
          <SheetTrigger asChild>
            <Button>
              <Menu />
              Menu
            </Button>
          </SheetTrigger>
          <SheetContent>
            <SheetHeader className="py-3 px-1">
              <SheetTitle className="sr-only">Menu</SheetTitle>
              <SheetDescription className="sr-only">Mobile Menu</SheetDescription>
              <div className="flex flex-row items-center justify-start">
                <SheetClose asChild>
                  <Button variant="ghost" className="text-neutral-500">
                    <ChevronLeft size={18} />
                    Close Menu
                  </Button>
                </SheetClose>
              </div>
            </SheetHeader>
            <TopbarNav />
          </SheetContent>
        </Sheet>
        <div className="w-full h-full flex items-center justify-end gap-3">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="text-neutral-500">
                <Search size={18} />
              </Button>
            </SheetTrigger>
            <SheetContent>
              <SheetHeader className="py-3 px-1">
                <SheetTitle className="sr-only">Menu</SheetTitle>
                <SheetDescription className="sr-only">Mobile Menu</SheetDescription>
                <div className="flex flex-row items-center justify-start">
                  <SheetClose asChild>
                    <Button variant="ghost" className="text-neutral-500">
                      <ChevronLeft size={18} />
                    </Button>
                  </SheetClose>
                  <TopbarSearch />
                </div>
              </SheetHeader>
            </SheetContent>
          </Sheet>
          <TopbarNotification />
          <TopbarUserProfile />
        </div>
      </div>
    </header>
  );
}
