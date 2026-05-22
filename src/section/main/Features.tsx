import { Container } from "@/components/shared/Container";
import { Line } from "@/components/shared/Line";

export const Features = () => {
    return (
        <section className="py-5">
            <Container>
                <Line />
                <div className="py-12 md:py-20 lg:py-24">
                    <h2 className="text-center font-playfair text-3xl sm:text-4xl md:text-5xl lg:text-6xl leading-tight">
                        IdeaCheck Pro Gives You <span className="text-premium-gold">Clarity</span>
                        <br className="hidden md:inline" /> Before You Invest
                    </h2>

                    <div className="py-12 md:py-20 lg:py-24">
                        <ul className="flex flex-col sm:flex-row sm:flex-wrap justify-center lg:justify-between items-center lg:items-start gap-12 lg:gap-4">
                            <li className="flex flex-col items-center gap-4 text-center w-full max-w-[240px]">
                                <img className="h-20" src="/icon/SearchwithS.svg" alt="" />
                                <h2 className="text-xl font-semibold">Market Check</h2>
                                <Line width={100} height={4} />
                                <h3 className="text-muted-grey text-lg md:text-xl">See real demand in minutes</h3>
                            </li>
                            <li className="flex flex-col items-center gap-4 text-center w-full max-w-[240px]">
                                <img className="h-20" src="/icon/ThreePeople.svg" alt="" />
                                <h2 className="text-xl font-semibold">Competitor Scan</h2>
                                <Line width={100} height={4} />
                                <h3 className="text-muted-grey text-lg md:text-xl">Know who you’re up against</h3>
                            </li>
                            <li className="flex flex-col items-center gap-4 text-center w-full max-w-[240px]">
                                <img className="h-20" src="/icon/Calendar.svg" alt="" />
                                <h2 className="text-xl font-semibold">Profit Check</h2>
                                <Line width={100} height={4} />
                                <h3 className="text-muted-grey text-lg md:text-xl">Test if your idea can make money</h3>
                            </li>
                            <li className="flex flex-col items-center gap-4 text-center w-full max-w-[240px]">
                                <img className="h-20" src="/icon/warningMan.svg" alt="" />
                                <h2 className="text-xl font-semibold">Risk Review</h2>
                                <Line width={100} height={4} />
                                <h3 className="text-muted-grey text-lg md:text-xl">Sport risks before they cost you</h3>
                            </li>
                            <li className="flex flex-col items-center gap-4 text-center w-full max-w-[240px]">
                                <img className="h-20" src="/icon/defender.svg" alt="" />
                                <h2 className="text-xl font-semibold">Go / No-Go</h2>
                                <Line width={100} height={4} />
                                <h3 className="text-muted-grey text-lg md:text-xl">Get a clear answer with confidence</h3>
                            </li>
                        </ul>
                    </div>

                </div>
                <Line />
            </Container>
        </section>
    );
};