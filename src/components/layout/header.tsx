"use client"

import { Container } from "@/components/shared/Container"
import { useState, useEffect } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from '@/lib/utils';
import { LogoAndLine } from "@/components/ui/logoAndLine"
import { Menu, X } from "lucide-react"

const NAV_LINKS = [
    { path: '/', label: 'Home' },
    { path: '/how-it-works', label: 'How It Works' },
    { path: '/contact', label: 'Contact' },
    { path: '/pricing', label: 'Pricing' },
    { path: '/sample-report', label: 'Sample Report' },
    { path: '/Confidentiality', label: 'Confidentiality' },
];

export const Header = () => {
    const pathname = usePathname();
    const [isOpen, setIsOpen] = useState(false);

    useEffect(() => {
        setIsOpen(false);
    }, [pathname]);

    return (
        <header key={pathname} className="relative border-b border-muted-grey bg-midnight-blue z-50">
            <Container>
                <div className="flex h-20 items-center justify-between">
                    <Link href={"/"} className="flex items-center gap-5">
                        <img src="/logo.png" alt="" className="w-12" />
                        <LogoAndLine margin="my-1" headerTitleSize="text-2xl" headerTextSize="text-[10px]" gap="gap-2" />
                    </Link>

                    <div className="hidden lg:flex gap-10 items-center">
                        <nav className="flex gap-8">
                            {NAV_LINKS.map((link) => {
                                const isActive = pathname === link.path;
                                return (
                                    <Link key={link.path} href={link.path} className={cn(
                                        "text-gray-400 flex items-center gap-2 h-20 tracking-wider text-xs 2xl:text-sm font-semibold transition-all duration-300 px-2 border-b-2 border-premium-gold",
                                        isActive
                                            ? "text-premium-gold"
                                            : "border-transparent premium-gold hover:text-light-gold hover:border-light-gold/20"
                                    )}>
                                        <h2>{link.label}</h2>
                                    </Link>
                                );
                            })}
                        </nav>
                        <Link href={"/start"} className="bg-premium-gold items-center flex justify-center h-10 px-4 rounded-[6px] drop-shadow-[0_0_15px_rgba(201,162,74,0.5)] tracking-wide transition-all hover:shadow-gold-glow hover:scale-101">
                            <h2 className="font-semibold text-[14px] text-deep-navy">START VALIDATION</h2>
                        </Link>
                    </div>

                    <button 
                        onClick={() => setIsOpen(!isOpen)} 
                        className="lg:hidden text-gray-400 hover:text-premium-gold transition-colors p-2"
                    >
                        {isOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
                    </button>
                </div>
            </Container>

            {isOpen && (
                <div className="absolute top-20 left-0 w-full bg-midnight-blue border-b border-muted-grey lg:hidden z-50 py-6 px-4">
                    <Container>
                        <nav className="flex flex-col gap-4">
                            {NAV_LINKS.map((link) => {
                                const isActive = pathname === link.path;
                                return (
                                    <Link key={link.path} href={link.path} className={cn(
                                        "text-gray-400 block py-2.5 px-4 text-sm font-semibold rounded-md transition-all duration-300",
                                        isActive 
                                            ? "text-premium-gold bg-premium-gold/10" 
                                            : "hover:text-light-gold hover:bg-white/5"
                                    )}>
                                        {link.label}
                                    </Link>
                                );
                            })}
                            <Link href={"/start"} className="bg-premium-gold items-center flex justify-center h-11 px-4 rounded-[6px] tracking-wide mt-4 w-full">
                                <span className="font-semibold text-[14px] text-deep-navy">START VALIDATION</span>
                            </Link>
                        </nav>
                    </Container>
                </div>
            )}
        </header>
    );
};