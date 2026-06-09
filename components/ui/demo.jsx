import { SplineScene } from "@/components/ui/splite.jsx";
import { Card } from "@/components/ui/card.jsx"
import { Spotlight } from "@/components/ui/spotlight.jsx"
import { BackgroundPaths, FloatingPaths } from "@/components/ui/background-paths.jsx"
 
export function SplineSceneBasic() {
  return (
    <Card className="w-full h-[500px] bg-gray-800 relative overflow-hidden">
      {/* bg-black/[0.96] */}
      {/* Background Paths integration */}
      <div className="absolute inset-0 z-0 opacity-40">
        <FloatingPaths position={1} />
        <FloatingPaths position={-1} />
      </div>

      <Spotlight
        className="-top-40 left-0 md:left-60 md:-top-20 z-10"
        fill="white"
      />
      
      <div className="flex h-full relative z-20">
        {/* Left content */}
        <div className="flex-1 p-8 relative z-10 flex flex-col justify-center">
          <h1 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-b from-neutral-50 to-neutral-400">
            Let’s Build Crazy Ideas Into Reality.
          </h1>
          <p className="mt-4 text-neutral-300 max-w-lg">
            We turn your most ambitious ideas into living, breathing digital experiences. 
            From pixel-perfect designs to high-performance applications, we don’t just build websites — we engineer success. 
            Let’s bring your vision to life.
          </p>
        </div>

        {/* Right content */}
        <div className="flex-1 relative">
          <SplineScene 
            scene="https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode"
            className="w-full h-full"
          />
        </div>
      </div>
    </Card>
  )
}

export function DemoBackgroundPaths() {
  return <BackgroundPaths title="Design Excellence" />
}
