import { Container } from "@/components/shared/Container";
import { Line } from "@/components/shared/Line"

export const WhyChooseUs = () => {
    return (
        <section>
            <Container>
                <Line />
                <ul className="flex flex-col md:flex-row justify-between items-stretch md:items-center gap-6 md:gap-4 md:flex-nowrap">

                    <li className="flex items-center gap-4 py-4 md:py-10 flex-1">
                        <img className="w-15 h-15 shrink-0" src="/icon/Protect.svg" alt="Confidential-icon" />
                        <div className="flex flex-col">
                            <h2 className="text-xl font-semibold">Confidential</h2>
                            <h3 className="text-muted-grey">100% privacy & security</h3>
                        </div>
                    </li>

                    <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-[#C9A24A] to-transparent md:h-22 md:w-[1px] md:bg-gradient-to-b md:from-transparent md:via-[#C9A24A] md:to-transparent shrink-0 self-center" />

                    <li className="flex items-center gap-4 py-4 md:py-10 flex-1 md:justify-center">
                        <img className="w-15 h-15 shrink-0" src="/icon/Search.svg" alt="Search-icon" />
                        <div className="flex flex-col">
                            <h2 className="text-xl font-semibold">Analyst Reviewed</h2>
                            <h3 className="text-muted-grey">Potential Market</h3>
                        </div>
                    </li>

                    <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-[#C9A24A] to-transparent md:h-22 md:w-[1px] md:bg-gradient-to-b md:from-transparent md:via-[#C9A24A] md:to-transparent shrink-0 self-center" />

                    <li className="flex items-center gap-4 py-4 md:py-10 flex-1 md:justify-center">
                        <img className="w-15 h-15 shrink-0" src="/icon/Replay.svg" alt="Replay-icon" />
                        <div className="flex flex-col">
                            <h2 className="text-xl font-semibold">48-Hour Turnaround</h2>
                            <h3 className="text-muted-grey">Validate your idea quickly</h3>
                        </div>
                    </li>
                    
                    <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-[#C9A24A] to-transparent md:h-22 md:w-[1px] md:bg-gradient-to-b md:from-transparent md:via-[#C9A24A] md:to-transparent shrink-0 self-center" />

                    <li className="flex items-center gap-4 py-4 md:py-10 flex-1 md:justify-end">
                        <img className="w-15 h-15 shrink-0" src="/icon/EarthPlanet.svg" alt="EarthPlanet-icon" />
                        <div className="flex flex-col">
                            <h2 className="text-xl font-semibold">South Africa Focused</h2>
                            <h3 className="text-muted-grey">Data instead of guesswork</h3>
                        </div>
                    </li>

                </ul>
                
            </Container>
        </section>
    );
}
