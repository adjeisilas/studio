import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Bot, Carrot, Leaf, ShoppingCart, Tractor } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { categories, products, testimonials } from "@/lib/placeholder-data";
import { getPlaceholderImage } from "@/lib/placeholder-images";
import AiProductRecommendations from "@/components/ai-product-recommendations";

export default function Home() {
  const trendingProducts = products.slice(0, 8);

  return (
    <div className="flex flex-col min-h-[100dvh]">
      <section className="relative w-full py-24 md:py-32 lg:py-48 xl:py-56">
        <Image
          src={getPlaceholderImage('hero-background').imageUrl}
          alt="A lush green farm"
          layout="fill"
          objectFit="cover"
          className="z-[-1] opacity-30"
          data-ai-hint="lush farm"
        />
        <div className="container px-4 md:px-6 text-center">
          <div className="max-w-3xl mx-auto space-y-4">
            <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl font-headline text-primary">
              From Farm to Table, Effortlessly
            </h1>
            <p className="text-lg text-foreground/80 md:text-xl">
              AgriConnect is the bridge between you and the freshest produce, straight from local farms. Discover, buy, and enjoy quality food while supporting your community.
            </p>
            <div className="flex flex-col gap-2 min-[400px]:flex-row justify-center">
              <Button asChild size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90">
                <Link href="/marketplace">
                  Shop Now <ShoppingCart className="ml-2" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href="/signup">
                  Become a Seller <Tractor className="ml-2" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section id="how-it-works" className="w-full py-12 md:py-24 lg:py-32 bg-secondary">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">How AgriConnect Works</h2>
              <p className="max-w-[900px] text-foreground/70 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                We've simplified the process of getting fresh produce from the farm to your home in three easy steps.
              </p>
            </div>
          </div>
          <div className="mx-auto grid max-w-5xl items-start gap-8 sm:grid-cols-2 md:gap-12 lg:grid-cols-3 lg:max-w-none mt-12">
            <div className="grid gap-1 text-center">
              <div className="flex justify-center items-center mb-4">
                <div className="bg-primary text-primary-foreground rounded-full p-4">
                  <Leaf className="h-8 w-8" />
                </div>
              </div>
              <h3 className="text-lg font-bold">1. Discover Products</h3>
              <p className="text-sm text-foreground/70">Farmers list their fresh produce. You browse and find what you love.</p>
            </div>
            <div className="grid gap-1 text-center">
              <div className="flex justify-center items-center mb-4">
                <div className="bg-primary text-primary-foreground rounded-full p-4">
                  <ShoppingCart className="h-8 w-8" />
                </div>
              </div>
              <h3 className="text-lg font-bold">2. Place Your Order</h3>
              <p className="text-sm text-foreground/70">Add items to your cart and check out securely. Farmers get notified instantly.</p>
            </div>
            <div className="grid gap-1 text-center">
              <div className="flex justify-center items-center mb-4">
                <div className="bg-primary text-primary-foreground rounded-full p-4">
                  <Tractor className="h-8 w-8" />
                </div>
              </div>
              <h3 className="text-lg font-bold">3. Enjoy Freshness</h3>
              <p className="text-sm text-foreground/70">Receive your order directly from the farm. It doesn't get any fresher!</p>
            </div>
          </div>
        </div>
      </section>

      <section id="categories" className="w-full py-12 md:py-24 lg:py-32">
        <div className="container px-4 md:px-6">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl text-center mb-12 font-headline">Shop by Category</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {categories.map((category) => (
              <Link href={`/marketplace?category=${category.name.toLowerCase()}`} key={category.id}>
                <Card className="overflow-hidden transition-transform transform hover:scale-105 hover:shadow-lg">
                  <CardContent className="p-0">
                    <Image
                      src={getPlaceholderImage(category.imageId).imageUrl}
                      alt={category.name}
                      width={300}
                      height={200}
                      className="object-cover w-full h-32"
                      data-ai-hint={getPlaceholderImage(category.imageId).imageHint}
                    />
                    <div className="p-4">
                      <h3 className="text-lg font-semibold text-center">{category.name}</h3>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section id="trending" className="w-full py-12 md:py-24 lg:py-32 bg-secondary">
        <div className="container px-4 md:px-6">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl text-center mb-12 font-headline">Trending Products</h2>
          <Carousel
            opts={{
              align: "start",
              loop: true,
            }}
            className="w-full max-w-6xl mx-auto"
          >
            <CarouselContent>
              {trendingProducts.map((product) => (
                <CarouselItem key={product.id} className="md:basis-1/2 lg:basis-1/3 xl:basis-1/4">
                  <div className="p-1">
                    <Card className="h-full flex flex-col">
                      <CardHeader className="p-0">
                        <Image
                          src={getPlaceholderImage(product.imageId).imageUrl}
                          alt={product.name}
                          width={400}
                          height={300}
                          className="object-cover rounded-t-lg w-full aspect-[4/3]"
                          data-ai-hint={getPlaceholderImage(product.imageId).imageHint}
                        />
                      </CardHeader>
                      <CardContent className="flex-grow p-4">
                        <Badge variant="secondary" className="mb-2">{product.category}</Badge>
                        <CardTitle className="text-lg font-semibold">{product.name}</CardTitle>
                        <p className="text-sm text-foreground/70">{product.farmerName}</p>
                      </CardContent>
                      <CardFooter className="flex justify-between items-center p-4">
                        <p className="text-xl font-bold text-primary">${product.price.toFixed(2)}</p>
                        <Button size="sm">
                          <ShoppingCart className="mr-2 h-4 w-4" /> Add to cart
                        </Button>
                      </CardFooter>
                    </Card>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="hidden sm:flex" />
            <CarouselNext className="hidden sm:flex" />
          </Carousel>
        </div>
      </section>

      <section id="ai-recommendations" className="w-full py-12 md:py-24 lg:py-32">
        <div className="container px-4 md:px-6">
          <div className="flex items-center justify-center space-x-4 text-center mb-12">
            <Bot className="h-10 w-10 text-primary" />
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">AI-Powered Recommendations</h2>
          </div>
          <AiProductRecommendations />
        </div>
      </section>

      <section id="testimonials" className="w-full py-12 md:py-24 lg:py-32 bg-secondary">
        <div className="container grid items-center justify-center gap-4 px-4 text-center md:px-6">
          <div className="space-y-3">
            <h2 className="text-3xl font-bold tracking-tighter md:text-4xl/tight font-headline">What Our Community Says</h2>
            <p className="mx-auto max-w-[600px] text-foreground/70 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Hear from happy customers and successful farmers who are part of the AgriConnect family.
            </p>
          </div>
          <div className="grid w-full grid-cols-1 lg:grid-cols-3 gap-8 pt-8">
            {testimonials.map((testimonial) => (
              <Card key={testimonial.id} className="text-left">
                <CardContent className="p-6">
                  <p className="mb-4 text-foreground/80">"{testimonial.quote}"</p>
                  <div className="flex items-center gap-4">
                    <Avatar>
                      <AvatarImage src={getPlaceholderImage(testimonial.imageId).imageUrl} data-ai-hint={getPlaceholderImage(testimonial.imageId).imageHint} />
                      <AvatarFallback>{testimonial.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-semibold">{testimonial.name}</p>
                      <p className="text-sm text-foreground/70">{testimonial.role}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
