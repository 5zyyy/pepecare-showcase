import Image from "next/image";
import Link from "next/link";
import NavBar from "@/components/NavBar";

export default function NotFound() {
  return (
    <div className="w-full min-h-screen bg-zinc-50 dark:bg-black">
      <NavBar />
      <div className="flex flex-col items-center justify-center min-h-[calc(100vh-4rem)] px-4 md:px-8 lg:px-12 py-12">
        <div className="w-full max-w-4xl mx-auto flex flex-col items-center">
          {/* Pepe Image */}
          <div className="relative w-full max-w-md mb-8">
            <div className="relative w-full aspect-square">
              <Image
                src="/pepe_pointing_gun.png"
                alt="Pepe pointing gun"
                fill
                className="object-contain"
                priority
                sizes="(max-width: 768px) 100vw, 400px"
              />
            </div>
          </div>

          {/* Headers */}
          <div className="text-center space-y-4 mb-8">
            <h1 className="font-bungee text-3xl md:text-4xl lg:text-5xl text-black dark:text-zinc-50">
              What are you doing here?
            </h1>
            <h2 className="text-xl md:text-2xl lg:text-3xl text-zinc-600 dark:text-zinc-400">
              You are not allowed here
            </h2>
          </div>

          {/* Go Home Button */}
          <Link
            href="/"
            className="font-bungee text-lg md:text-xl px-8 py-4 rounded-full bg-[#3B82F6] text-white hover:bg-[#2563EB] hover:scale-105 hover:shadow-lg hover:shadow-[#3B82F6]/50 transition-all duration-300 inline-block"
          >
            Go Home
          </Link>
        </div>
      </div>
    </div>
  );
}

