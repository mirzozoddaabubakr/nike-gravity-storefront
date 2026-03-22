import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface GlassPanelProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  intensity?: 'low' | 'medium' | 'high';
}

export default function GlassPanel({ children, className, intensity = 'medium', ...props }: GlassPanelProps) {
  const intensityClasses = {
    low: 'backdrop-blur-md bg-white/5 dark:bg-black/10 border-white/10 dark:border-white/5',
    medium: 'backdrop-blur-xl bg-white/10 dark:bg-black/20 border-white/20 dark:border-white/10',
    high: 'backdrop-blur-2xl bg-white/20 dark:bg-black/40 border-white/30 dark:border-white/20',
  };

  return (
    <div 
      className={cn(
        "rounded-[2rem] border shadow-sm transition-all duration-300",
        intensityClasses[intensity],
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
