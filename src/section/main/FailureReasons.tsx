import React from 'react';
import { Container } from "@/components/shared/Container";
import { ChevronRight } from 'lucide-react'; 

export const FailureReasons = () => {
    return (
        <section className="py-16 xl:py-24 text-white overflow-hidden">
            <Container>
                <ul className="grid grid-cols-1 md:grid-cols-2 xl:flex xl:flex-row w-full xl:justify-between items-center gap-12 xl:gap-0 h-auto xl:h-[350px]">
                    
                    <li className="flex flex-col text-center gap-4 w-full sm:w-64 xl:w-48 mx-auto shrink-0 translate-y-0 xl:translate-y-10">
                        <div className="flex flex-col">
                            <h2 className="text-lg font-semibold tracking-wide">Unclear demand</h2>
                            <h3 className="text-gray-400 text-sm mt-1">Uncertain revenue</h3>
                        </div>
                        <img className="mx-auto w-20" src="/icon/SearchDemand.svg" alt="Unclear demand" />
                    </li>

                    <li className="hidden xl:block relative flex-1 mx-2 h-full pointer-events-none">
                        <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="none">
                            <line x1="0%" y1="65%" x2="100%" y2="35%" stroke="#ffffff" strokeWidth="1" strokeOpacity="0.4" />
                        </svg>
                        <ChevronRight 
                            strokeWidth={2.5} 
                            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 text-premium-gold rotate-[-25deg]" 
                        />
                    </li>

                    <li className="flex flex-col xl:flex-col-reverse text-center gap-4 w-full sm:w-64 xl:w-48 mx-auto shrink-0 translate-y-0 xl:-translate-y-10">
                        <div className="flex flex-col">
                            <h2 className="text-lg font-semibold tracking-wide">Unknown competitors</h2>
                            <h3 className="text-gray-400 text-sm mt-1">Invisible risks</h3>
                        </div>
                        <img className="mx-auto w-20" src="/icon/People.svg" alt="Unknown competitors" />
                    </li>

                    <li className="hidden xl:block relative flex-1 mx-2 h-full pointer-events-none">
                        <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="none">
                            <line x1="0%" y1="35%" x2="100%" y2="65%" stroke="#ffffff" strokeWidth="1" strokeOpacity="0.4" />
                        </svg>
                        <ChevronRight 
                            strokeWidth={2.5} 
                            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 text-premium-gold rotate-[25deg]" 
                        />
                    </li>

                    <li className="flex flex-col text-center gap-4 w-full sm:w-64 xl:w-48 mx-auto shrink-0 translate-y-0 xl:translate-y-10">
                        <div className="flex flex-col">
                            <h2 className="text-lg font-semibold tracking-wide">Overpriced or overbuilt</h2>
                            <h3 className="text-gray-400 text-sm mt-1">Wasted resources</h3>
                        </div>
                        <img className="mx-auto w-20" src="/icon/ComboChart.svg" alt="Overpriced" />
                    </li>

                    <li className="hidden xl:block relative flex-1 mx-2 h-full pointer-events-none">
                        <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="none">
                            <line x1="0%" y1="65%" x2="100%" y2="35%" stroke="#ffffff" strokeWidth="1" strokeOpacity="0.4" />
                        </svg>
                        <ChevronRight 
                            strokeWidth={2.5} 
                            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 text-premium-gold rotate-[-25deg]" 
                        />
                    </li>

                    <li className="flex flex-col xl:flex-col-reverse text-center gap-4 w-full sm:w-64 xl:w-48 mx-auto shrink-0 translate-y-0 xl:-translate-y-10">
                        <div className="flex flex-col">
                            <h2 className="text-lg font-semibold tracking-wide">No clear go</h2>
                            <h3 className="text-gray-400 text-sm mt-1">Money at risk</h3>
                        </div>
                        <img className="mx-auto w-20" src="/icon/Lock.svg" alt="No clear go" />
                    </li>

                </ul>
            </Container>
        </section>
    );
};