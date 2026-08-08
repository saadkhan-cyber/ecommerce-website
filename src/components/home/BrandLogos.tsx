const brands = [
  { name: "Nike", letter: "N" },
  { name: "Apple", letter: "A" },
  { name: "Samsung", letter: "S" },
  { name: "Sony", letter: "Sy" },
  { name: "Adidas", letter: "Ad" },
  { name: "Puma", letter: "P" },
  { name: "Levi's", letter: "L" },
  { name: "Zara", letter: "Z" },
  { name: "H&M", letter: "H" },
  { name: "Uniqlo", letter: "U" },
];

function BrandItem({ brand }: { brand: (typeof brands)[number] }) {
  return (
    <div className="flex-shrink-0 flex items-center justify-center h-16 sm:h-20 px-8 sm:px-12 rounded-xl border bg-card/50 grayscale opacity-60 hover:grayscale-0 hover:opacity-100 hover:shadow-md transition-all duration-300 cursor-default">
      <div className="flex items-center gap-2">
        <div className="h-8 w-8 rounded-lg bg-primary/10 flex items-center justify-center text-xs font-bold text-primary">
          {brand.letter}
        </div>
        <span className="text-sm sm:text-base font-semibold text-foreground/80">
          {brand.name}
        </span>
      </div>
    </div>
  );
}

export function BrandLogos() {
  return (
    <div className="relative overflow-hidden">
      <div className="flex gap-4 animate-marquee">
        {[...brands, ...brands].map((brand, i) => (
          <BrandItem key={`${brand.name}-${i}`} brand={brand} />
        ))}
      </div>
    </div>
  );
}
