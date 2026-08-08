import { ButtonLink } from "@/components/ui/button-link";

export default function NotFound() {
  return (
    <div className="container mx-auto px-4 py-32 text-center space-y-6">
      <div className="text-8xl font-bold text-primary/20">404</div>
      <h1 className="text-3xl font-bold">Page Not Found</h1>
      <p className="text-muted-foreground max-w-md mx-auto">
        Sorry, we couldn&apos;t find the page you&apos;re looking for. It might have been
        moved or doesn&apos;t exist.
      </p>
      <div className="flex gap-4 justify-center">
        <ButtonLink href="/">Go Home</ButtonLink>
        <ButtonLink href="/products" variant="outline">
          Browse Products
        </ButtonLink>
      </div>
    </div>
  );
}
