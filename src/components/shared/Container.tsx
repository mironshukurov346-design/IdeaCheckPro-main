import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface ContainerProps {
  children: ReactNode;
  className?: string;
  size?: 'default' | 'minWide' | 'wide' | 'full' | 'mini'; 
}

export const Container = ({ children, className, size = 'default' }: ContainerProps) => {
  return (
    <div className={cn(
      "mx-auto w-full px-4 md:px-6",
      size === 'mini' && "max-w-300", // 1200px
      size === 'default' && "max-w-350", // 1400px
      size === 'minWide' && "max-w-375", // 1500px
      size === 'wide' && "max-w-400", // 1600px
      size === 'full' && "max-w-full",
      className
    )}>
      {children}
    </div>
  );
};