"use client";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import gsap from "gsap";
import { useEffect } from "react";
export default function Home() {
  
  return (
    <div className="relative w-screen h-screen overflow-hidden">
      {/* Background */}
      <Image
        src="/HeroBg.png"
        alt="Hero Background"
        fill
        className="object-cover"
        priority
      />

      {/* Content */}
      <div className="relative z-10 flex flex-col justify-center h-full text-white px-6 md:px-24 max-w-6xl">
        {/* YC Tag */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/20 bg-white/5 backdrop-blur-md text-white text-sm md:text-base font-medium mb-8 w-fit">
          {/* <span className="inline-block w-2 h-2 rounded-full bg-blue-400 [font-family:var(--font-lora)]"></span> */}
          <Image src="/yc.png" alt="YC Logo" width={20} height={20} className=""/>
          Backed by Y Combinator
        </div>

        {/* Heading */}
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight tracking-tight [font-family:var(--font-lexend-deca)] -mt-5 ">
          Unlock 70% Margins <br /> on Every Support Ticket.
        </h1>

        {/* Subtext */}
        <p className="mt-6 text-base md:text-lg lg:text-xl text-gray-200 max-w-3xl [font-family:var(--font-lora)] ">
          Our AI support engineers handle tickets at Netflix-level speed, helping you grow without limits.
        </p>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 mt-8 [font-family:var(--font-lora)]">
          <Button
            variant="ghost"
            className="px-8 py-5 text-sm md:text-xl font-light text-white border border-white/50  hover:bg-white transition"
          >
            Sign up
          </Button>

          <Button
            variant="default"
            className="px-8 py-5 text-lg md:text-xl text-black bg-white border border-white/50  hover:bg-black hover:text-white transition"
          >
            Get a demo
          </Button>
        </div>

        {/* Scrolling Images */}
        <div className="relative overflow-hidden mt-12 whitespace-nowrap">
  <div className="flex gap-8 md:gap-12 inline-flex animate-scroll filter invert brightness-0 saturate-0 opacity-80">
    <div className="flex gap-8 md:gap-12 inline-flex animate-scroll filter invert brightness-0 saturate-0 opacity-80">
  {/* First set */}
  <Image src="/partners/ninjaone.png" alt="NinjaOne" width={200} height={80} className="max-h-12 md:max-h-16 w-auto object-contain" />
  <Image src="/partners/superops.png" alt="SuperOps" width={200} height={80} className="max-h-12 md:max-h-16 w-auto object-contain" />
  <Image src="/partners/microsoft.png" alt="Microsoft" width={130} height={60} className="max-h-12 md:max-h-16 w-auto object-contain" />
  <Image src="/partners/netflix.png" alt="Netflix" width={130} height={60} className="max-h-12 md:max-h-16 w-auto object-contain" />
  <Image src="/partners/openai.png" alt="OpenAI" width={110} height={60} className="max-h-12 md:max-h-16 w-auto object-contain" />
  <Image src="/partners/nvidia.png" alt="Nvidia" width={110} height={60} className="max-h-12 md:max-h-16 w-auto object-contain" />

  {/* Duplicate set */}
  <Image src="/partners/ninjaone.png" alt="NinjaOne" width={200} height={80} className="max-h-12 md:max-h-16 w-auto object-contain" />
  <Image src="/partners/superops.png" alt="SuperOps" width={200} height={80} className="max-h-12 md:max-h-16 w-auto object-contain" />
  <Image src="/partners/microsoft.png" alt="Microsoft" width={130} height={60} className="max-h-12 md:max-h-16 w-auto object-contain" />
  <Image src="/partners/netflix.png" alt="Netflix" width={130} height={60} className="max-h-12 md:max-h-16 w-auto object-contain" />
  <Image src="/partners/openai.png" alt="OpenAI" width={110} height={60} className="max-h-12 md:max-h-16 w-auto object-contain" />
  <Image src="/partners/nvidia.png" alt="Nvidia" width={110} height={60} className="max-h-12 md:max-h-16 w-auto object-contain" />
  {/* Duplicate set */}
  <Image src="/partners/ninjaone.png" alt="NinjaOne" width={200} height={80} className="max-h-12 md:max-h-16 w-auto object-contain" />
  <Image src="/partners/superops.png" alt="SuperOps" width={200} height={80} className="max-h-12 md:max-h-16 w-auto object-contain" />
  <Image src="/partners/microsoft.png" alt="Microsoft" width={130} height={60} className="max-h-12 md:max-h-16 w-auto object-contain" />
  <Image src="/partners/netflix.png" alt="Netflix" width={130} height={60} className="max-h-12 md:max-h-16 w-auto object-contain" />
  <Image src="/partners/openai.png" alt="OpenAI" width={110} height={60} className="max-h-12 md:max-h-16 w-auto object-contain" />
  <Image src="/partners/nvidia.png" alt="Nvidia" width={110} height={60} className="max-h-12 md:max-h-16 w-auto object-contain" />
</div>

  </div>
</div>
      </div>
      {/* Tailwind Animation */}
      <style jsx global>{`
  @keyframes scroll {
    0% {
      transform: translateX(-50%);
    }
    100% {
      transform: translateX(50%);
    }
  }

  .animate-scroll {
    display: inline-flex;
    animation: scroll 35s linear infinite;
  }
`}</style>

    </div>
  );
}
