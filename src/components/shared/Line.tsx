"use client"
interface LineProps {
    color?: string;
    height?: number;
    width?: number;
}

export const Line = ({ color = '#C9A24A', height = 2, width = 100 }: LineProps) => {
    return (
            <div className="flex justify-center">
                <div style={{ height: `${height}px`, width: `${width}%` }} className="">
                    <svg
                        viewBox="0 0 100 4"
                        preserveAspectRatio="none"
                        className="w-full h-full"
                    >
                        <path d="M 0,2 Q 50,0 100,2 Q 50,4 0,2 Z" fill={color} />
                    </svg>
                </div>
            </div>
    );
}