import Image from "next/image"

export function HeroBanner() {
  return (
    <section className="w-full bg-background">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header text above image */}
        <div className="text-center mb-6">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-3">
            Corporate Football Team Dashboard
          </h1>
          <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto">
            Track matches, goals, assists and player stats
          </p>
        </div>
        
        {/* Full team photo - no cropping, full visibility */}
        <div className="relative w-full rounded-xl overflow-hidden shadow-xl">
          <div className="relative w-full">
            <Image
              src="/images/football-hero.jpg"
              alt="Corporate Football Team"
              width={1200}
              height={675}
              className="w-full h-auto object-contain"
              priority
            />
            {/* Subtle dark overlay for better visibility */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent pointer-events-none" />
          </div>
        </div>
      </div>
    </section>
  )
}
