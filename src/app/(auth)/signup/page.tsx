import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Leaf, User, Tractor } from "lucide-react";
import { Icons } from "@/components/icons";

export default function SignupPage() {
  return (
    <div className="flex items-center justify-center min-h-[calc(100vh-10rem)] bg-background py-12">
      <Card className="mx-auto max-w-sm w-full">
        <CardHeader>
          <CardTitle className="text-2xl font-headline flex items-center gap-2">
            <Leaf className="text-primary"/> Create an Account
          </CardTitle>
          <CardDescription>
            Join AgriConnect as a Customer or a Farmer.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="customer" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="customer"><User className="mr-2 h-4 w-4"/>Customer</TabsTrigger>
              <TabsTrigger value="farmer"><Tractor className="mr-2 h-4 w-4"/>Farmer</TabsTrigger>
            </TabsList>
            <TabsContent value="customer">
              <div className="grid gap-4 mt-4">
                 <div className="grid gap-2">
                  <Label htmlFor="first-name">First name</Label>
                  <Input id="first-name" placeholder="Max" required />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="last-name">Last name</Label>
                  <Input id="last-name" placeholder="Robinson" required />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="m@example.com"
                    required
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="password">Password</Label>
                  <Input id="password" type="password" />
                </div>
                <Button type="submit" className="w-full">
                  Create Customer Account
                </Button>
                <Button variant="outline" className="w-full">
                  <Icons.google className="mr-2 h-4 w-4" />
                  Sign up with Google
                </Button>
              </div>
            </TabsContent>
            <TabsContent value="farmer">
              <div className="grid gap-4 mt-4">
                <div className="grid gap-2">
                  <Label htmlFor="farm-name">Farm Name</Label>
                  <Input id="farm-name" placeholder="Sunny Meadows Farm" required />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="farmer-email">Email</Label>
                  <Input
                    id="farmer-email"
                    type="email"
                    placeholder="farmer@sunny.com"
                    required
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="farmer-password">Password</Label>
                  <Input id="farmer-password" type="password" />
                </div>
                <Button type="submit" className="w-full">
                  Create Farmer Account
                </Button>
                <Button variant="outline" className="w-full">
                  <Icons.google className="mr-2 h-4 w-4" />
                  Sign up with Google
                </Button>
              </div>
            </TabsContent>
          </Tabs>
          <div className="mt-4 text-center text-sm">
            Already have an account?{" "}
            <Link href="/login" className="underline">
              Login
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
