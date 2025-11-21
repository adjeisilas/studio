import Link from "next/link";
import { Leaf, Twitter, Facebook, Instagram } from "lucide-react";
import { Separator } from "../ui/separator";

export function Footer() {
  return (
    <footer className="bg-secondary/50">
      <div className="container mx-auto py-12 px-4 md:px-6">
        <div className="grid gap-8 md:grid-cols-4">
          <div className="space-y-4 md:col-span-1">
            <Link href="/" className="flex items-center gap-2">
              <Leaf className="h-6 w-6 text-primary" />
              <span className="text-xl font-bold font-headline">AgriConnect</span>
            </Link>
            <p className="text-sm text-muted-foreground">
              Connecting farmers and customers for a fresher future.
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-8 md:col-span-3">
            <div className="space-y-2">
              <h4 className="font-semibold">Platform</h4>
              <ul className="space-y-1">
                <li><Link href="/marketplace" className="text-sm text-muted-foreground hover:text-primary">Marketplace</Link></li>
                <li><Link href="#" className="text-sm text-muted-foreground hover:text-primary">For Farmers</Link></li>
                <li><Link href="#" className="text-sm text-muted-foreground hover:text-primary">For Customers</Link></li>
              </ul>
            </div>
            <div className="space-y-2">
              <h4 className="font-semibold">Company</h4>
              <ul className="space-y-1">
                <li><Link href="#" className="text-sm text-muted-foreground hover:text-primary">About Us</Link></li>
                <li><Link href="#" className="text-sm text-muted-foreground hover:text-primary">Contact</Link></li>
                <li><Link href="#" className="text-sm text-muted-foreground hover:text-primary">Careers</Link></li>
              </ul>
            </div>
            <div className="space-y-2">
              <h4 className="font-semibold">Legal</h4>
              <ul className="space-y-1">
                <li><Link href="#" className="text-sm text-muted-foreground hover:text-primary">Privacy Policy</Link></li>
                <li><Link href="#" className="text-sm text-muted-foreground hover:text-primary">Terms of Service</Link></li>
              </ul>
            </div>
          </div>
        </div>
        <Separator className="my-8" />
        <div className="flex flex-col md:flex-row justify-between items-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} AgriConnect. All rights reserved.</p>
          <div className="flex gap-4 mt-4 md:mt-0">
            <Link href="#" className="hover:text-primary"><Twitter className="h-5 w-5" /></Link>
            <Link href="#" className="hover:text-primary"><Facebook className="h-5 w-5" /></Link>
            <Link href="#" className="hover:text-primary"><Instagram className="h-5 w-5" /></Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
