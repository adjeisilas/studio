import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Pagination, PaginationContent, PaginationEllipsis, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious } from "@/components/ui/pagination";
import { Separator } from "@/components/ui/separator";
import { Slider } from "@/components/ui/slider";
import { ProductCard } from "@/components/product-card";
import { products, categories } from "@/lib/placeholder-data";

export default function MarketplacePage() {
  return (
    <div className="container mx-auto px-4 md:px-6 py-8">
      <div className="grid md:grid-cols-[240px_1fr] gap-8">
        <aside className="hidden md:block">
          <Card>
            <CardContent className="p-6">
              <h2 className="text-lg font-semibold mb-4 font-headline">Filters</h2>
              <div className="space-y-6">
                <div>
                  <h3 className="font-semibold mb-2">Category</h3>
                  <div className="space-y-2">
                    {categories.map((category) => (
                      <div key={category.id} className="flex items-center">
                        <Checkbox id={`category-${category.id}`} />
                        <Label htmlFor={`category-${category.id}`} className="ml-2">
                          {category.name}
                        </Label>
                      </div>
                    ))}
                  </div>
                </div>
                <Separator />
                <div>
                  <h3 className="font-semibold mb-2">Price Range</h3>
                  <Slider
                    defaultValue={[50]}
                    max={100}
                    step={1}
                    className="my-4"
                  />
                  <div className="flex justify-between text-sm text-muted-foreground">
                    <span>$0</span>
                    <span>$100+</span>
                  </div>
                </div>
                <Separator />
                <div>
                  <h3 className="font-semibold mb-2">Location</h3>
                  <Input placeholder="Enter zip code or city" />
                </div>
                <Button className="w-full bg-accent text-accent-foreground hover:bg-accent/90">Apply Filters</Button>
              </div>
            </CardContent>
          </Card>
        </aside>
        <main>
          <div className="flex flex-col md:flex-row justify-between items-center mb-6 gap-4">
            <h1 className="text-3xl font-bold font-headline">Explore Fresh Produce</h1>
            <div className="w-full md:w-1/3">
              <Input placeholder="Search for products..." />
            </div>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          <Pagination className="mt-8">
            <PaginationContent>
              <PaginationItem>
                <PaginationPrevious href="#" />
              </PaginationItem>
              <PaginationItem>
                <PaginationLink href="#">1</PaginationLink>
              </PaginationItem>
              <PaginationItem>
                <PaginationLink href="#" isActive>
                  2
                </PaginationLink>
              </PaginationItem>
              <PaginationItem>
                <PaginationLink href="#">3</PaginationLink>
              </PaginationItem>
              <PaginationItem>
                <PaginationEllipsis />
              </PaginationItem>
              <PaginationItem>
                <PaginationNext href="#" />
              </PaginationItem>
            </PaginationContent>
          </Pagination>
        </main>
      </div>
    </div>
  );
}
