import Link from "next/link"
import { Container } from "@/components/shared/Container"
import { MoveRight } from 'lucide-react';

export const Hero = () => {
    return (
        <section style={{ backgroundImage: `url('/bg1.png')` }} className="bg-cover  bg-no-repeat flex items-center py-12 lg:py-30">
            <Container>
                <div className="flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-6">
                    <div className="w-full lg:max-w-[55%] flex flex-col gap-6 md:gap-8 lg:gap-10 text-center lg:text-left items-center lg:items-start">
                        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-playfair text-soft-grey leading-tight">
                            Validate Your <br className="hidden lg:inline"/> Business Idea <span className="text-premium-gold">Before</span><br className="hidden lg:inline"/> You Waste Money
                        </h1>
                        <h2 className="text-white/70 text-base sm:text-lg md:text-xl lg:text-[24px] leading-relaxed md:leading-10 font-light max-w-2xl">
                            Get a 48-hour business validation report covering market demand, competitors, monetisation, risks, and a clear Go / No-Go verdict.
                        </h2>
                       <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
    <Link 
        href={"/start"} 
        className="bg-gradient-to-r from-[#c09121] via-[#ebc453] to-[#a67c1b] border-[3px] border-[#e5e7eb] items-center flex justify-center h-13 px-8 rounded-tl-[24px] rounded-br-[24px] rounded-tr-[4px] rounded-bl-[4px] drop-shadow-[0_0_15px_rgba(201,162,74,0.5)] tracking-wide transition-all hover:shadow-gold-glow hover:scale-101 w-full sm:w-auto"
    >
        <span className="font-bold text-[15px] text-deep-navy flex gap-2 items-center justify-center">
            START VALIDATION <MoveRight />
        </span>
    </Link>

    <Link 
        href={"/pricing"} 
        className="bg-gradient-to-r from-[#9ca3af] via-[#e5e7eb] to-[#6b7280] border-[3px] border-[#d4af37] items-center flex justify-center h-13 px-8 rounded-tl-[24px] rounded-br-[24px] rounded-tr-[4px] rounded-bl-[4px] drop-shadow-[0_0_15px_rgba(201,162,74,0.5)] tracking-wide transition-all hover:shadow-soft-grey hover:scale-101 w-full sm:w-auto"
    >
        <span className="font-bold text-[15px] text-deep-navy">
            SEE WHAT'S INCLUDED
        </span>
    </Link>
</div>
                    </div>
                    <div className="w-full lg:max-w-[45%] flex justify-center items-center">
                        <img className="w-full max-w-[450px] lg:max-w-[680px] object-contain" src="/hero-page-img.png" alt="" />
                    </div>
                </div>
            </Container>
        </section>
    );
}