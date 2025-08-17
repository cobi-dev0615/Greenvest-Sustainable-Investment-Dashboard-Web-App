import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  size?: "sm" | "md" | "lg";
  showText?: boolean;
}

export function Logo({ className, size = "md", showText = true }: LogoProps) {
  const sizeClasses = {
    sm: "w-6 h-6",
    md: "w-8 h-8",
    lg: "w-12 h-12",
  };

  const textSizeClasses = {
    sm: "text-lg",
    md: "text-xl",
    lg: "text-2xl",
  };

  return (
    <div className={cn("flex items-center space-x-3", className)}>
      <div className={cn("relative", sizeClasses[size])}>
        <svg
          viewBox="0 0 40 40"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full"
        >
          {/* Outer circle - sophisticated gradient */}
          <defs>
            <linearGradient
              id="logoGradient"
              x1="0%"
              y1="0%"
              x2="100%"
              y2="100%"
            >
              <stop offset="0%" stopColor="#10b981" />
              <stop offset="50%" stopColor="#059669" />
              <stop offset="100%" stopColor="#047857" />
            </linearGradient>
            <linearGradient
              id="leafGradient"
              x1="0%"
              y1="0%"
              x2="100%"
              y2="100%"
            >
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="100%" stopColor="#f0fdf4" />
            </linearGradient>
          </defs>

          {/* Background circle with sophisticated styling */}
          <circle
            cx="20"
            cy="20"
            r="18"
            fill="url(#logoGradient)"
            stroke="#065f46"
            strokeWidth="0.5"
          />

          {/* Inner decorative ring */}
          <circle
            cx="20"
            cy="20"
            r="15"
            fill="none"
            stroke="rgba(255,255,255,0.2)"
            strokeWidth="0.5"
          />

          {/* Stylized leaf/growth symbol */}
          <g transform="translate(10, 8)">
            {/* Main leaf shape */}
            <path
              d="M10 2C14 2 18 6 18 12C18 18 14 22 10 22C6 22 2 18 2 12C2 6 6 2 10 2Z"
              fill="url(#leafGradient)"
              opacity="0.9"
            />

            {/* Leaf vein */}
            <path
              d="M10 4L10 20"
              stroke="#059669"
              strokeWidth="1"
              opacity="0.7"
            />

            {/* Side veins */}
            <path
              d="M8 8L10 10L12 8"
              stroke="#059669"
              strokeWidth="0.8"
              fill="none"
              opacity="0.6"
            />
            <path
              d="M8 14L10 16L12 14"
              stroke="#059669"
              strokeWidth="0.8"
              fill="none"
              opacity="0.6"
            />

            {/* Growth indicator dots */}
            <circle cx="6" cy="8" r="1" fill="#ffffff" opacity="0.8" />
            <circle cx="14" cy="10" r="0.8" fill="#ffffff" opacity="0.6" />
            <circle cx="12" cy="18" r="0.6" fill="#ffffff" opacity="0.4" />
          </g>

          {/* Subtle shine effect */}
          <ellipse
            cx="15"
            cy="12"
            rx="3"
            ry="6"
            fill="rgba(255,255,255,0.15)"
            transform="rotate(-25 15 12)"
          />
        </svg>
      </div>

      {showText && (
        <span
          className={cn(
            "font-bold tracking-tight text-neutral-900 dark:text-white",
            textSizeClasses[size],
          )}
        >
          Greenvest
        </span>
      )}
    </div>
  );
}
