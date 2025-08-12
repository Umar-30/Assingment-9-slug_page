import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Heart, MenuIcon, Search, ShoppingCart } from "lucide-react";
import Link from "next/link";
import React from "react";

const Navbar = () => {
  return (
    <nav className="w-full border-b-2 border-gray-300 p-4 bg-blue-200">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <h1 className="font-bold text-2xl"> EXCLUSIVE</h1>
        <div className="hidden md:flex gap-4 ">
          <Link href={"./"} className="text-[16px] font-normal">
            Home
          </Link>
          <Link href={"#"} className="text-[16px] font-normal">
            Contact
          </Link>
          <Link href={'about'} className="text-[16px] font-normal">
            About
          </Link>
          <Link href={"#"} className="text-[16px] font-normal">
            Sing Up
          </Link>
        </div>
        <div className="hidden md:flex gap-4">
          <div className="relative">
            <Input
              placeholder="Search Products"
              className="bg-[#f5f5f5] rounded"
            />
            <Search className="absolute right-2 top-2" />
          </div>
          <div>
            <Button variant={"outline"} size={"icon"} className="rounded-full">
              <Heart />
            </Button>
            <Button variant={"outline"} size={"icon"} className="rounded-full">
              <ShoppingCart />
            </Button>
          </div>
        </div>
        <Sheet>
          <SheetTrigger asChild className="flex md:hidden">
            <Button variant={"outline"} size={"icon"} className="rounded-sm">
              <MenuIcon />
            </Button>
          </SheetTrigger>
          <SheetContent>
            <SheetHeader>
              <SheetTitle>EXCLUSIVE</SheetTitle>
            </SheetHeader>
            <div className="flex flex-col gap-6 mt-6">
              <Link href={"#"} className="text-[16px] font-normal">
                Home
              </Link>
              <Link href={"#"} className="text-[16px] font-normal">
                Contact
              </Link>
              <Link href={"#"} className="text-[16px] font-normal">
                About
              </Link>
              <Link href={"#"} className="text-[16px] font-normal">
                Sing Up
              </Link>
            </div>
            <div className="mt-4">
              <div className="relative">
                <Input
                  placeholder="Search Products"
                  className="bg-[#f5f5f5] rounded"
                />
                <Search className="absolute right-2 top-2" />
              </div>
              <div className="mt-4  flex gap-3">
                <Button
                  variant={"outline"}
                  size={"icon"}
                  className="rounded-full"
                >
                  <Heart />
                </Button>
                <Button
                  variant={"outline"}
                  size={"icon"}
                  className="rounded-full"
                >
                  <ShoppingCart />
                </Button>
              </div>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </nav>
  );
};

export default Navbar;
