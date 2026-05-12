import Image from "next/image"

export function HeroBanner() {
  return (
    <div className="relative w-full h-[280px] md:h-[340px] overflow-hidden">
      <Image
        src="/images/football-hero.jpg"
        alt="Football stadium"
        fill
        className="object-cover"
        priority
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-background" />
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
        <h1 className="text-3xl md:text-5xl font-bold text-white drop-shadow-lg mb-3">
          Corporate Football Team Dashboard
        </h1>
        <p className="text-base md:text-lg text-white/90 max-w-xl drop-shadow-md">
          Track matches, goals, assists and player stats
        </p>
      </div>
    </div>
  )
}
