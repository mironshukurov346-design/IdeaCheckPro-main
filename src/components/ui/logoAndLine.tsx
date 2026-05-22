"use client"

interface LogoAndLineInterface {
    margin?: string,
    headerTitleSize?: string,
    headerTextSize?: string,
    gap?: string
}



export const LogoAndLine = ({ margin = "my-4", headerTitleSize = "text-4xl", headerTextSize = "text-xs", gap = "gap-4"} : LogoAndLineInterface) => {
    return (
        <div className='text-center items-center'>
            <span className={`font-playfair ${headerTitleSize} font-bold text-gray-200 tracking-wide`}>
                IDEACHECK <span className="text-premium-gold">PRO</span>
            </span>
            <div className={`flex items-center w-full ${margin} ${gap}`}>
                <div className="flex-1 border-t border-premium-gold"></div>
                <h2 className={`text-gray-300 ${headerTextSize} text-center`}>VALIDATE. DECIDE. SUCCEED.</h2>
                <div className="flex-1 border-t border-premium-gold"></div>
            </div>
        </div>
    );
}