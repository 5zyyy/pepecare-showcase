export default function PnlGraph() {
  return (
    <div className="w-full">
      <div className="relative bg-zinc-900 dark:bg-black rounded-lg p-6 md:p-8 border border-zinc-800">
        {/* SVG Graph */}
        <div className="w-full h-64 md:h-80 relative">
          {/* PnL Percentage Display - Overlay */}
          <div className="absolute top-4 right-4 z-10">
            <p className="font-bungee text-xl md:text-2xl lg:text-3xl text-[#00FF88] drop-shadow-[0_0_8px_rgba(0,255,136,0.6)]">
              +6767%
            </p>
          </div>
          <svg
            viewBox="0 0 400 200"
            className="w-full h-full"
            preserveAspectRatio="none"
          >
            {/* Grid lines */}
            <defs>
              <linearGradient id="lineGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#00FF88" stopOpacity="0.8" />
                <stop offset="100%" stopColor="#00FF88" stopOpacity="0.2" />
              </linearGradient>
              <filter id="glow">
                <feGaussianBlur stdDeviation="3" result="coloredBlur" />
                <feMerge>
                  <feMergeNode in="coloredBlur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>
            
            {/* Area under curve */}
            <path
              d="M 0 180 Q 80 160, 120 140 T 200 100 T 280 60 T 360 40 T 400 20 L 400 200 L 0 200 Z"
              fill="url(#lineGradient)"
              opacity="0.3"
            />
            
            {/* Main line */}
            <path
              d="M 0 180 Q 80 160, 120 140 T 200 100 T 280 60 T 360 40 T 400 20"
              fill="none"
              stroke="#00FF88"
              strokeWidth="3"
              filter="url(#glow)"
              className="animate-pulse"
            />
            
            {/* Data points */}
            <circle cx="80" cy="160" r="4" fill="#00FF88" filter="url(#glow)" />
            <circle cx="120" cy="140" r="4" fill="#00FF88" filter="url(#glow)" />
            <circle cx="200" cy="100" r="4" fill="#00FF88" filter="url(#glow)" />
            <circle cx="280" cy="60" r="4" fill="#00FF88" filter="url(#glow)" />
            <circle cx="360" cy="40" r="4" fill="#00FF88" filter="url(#glow)" />
            <circle cx="400" cy="20" r="5" fill="#00FF88" filter="url(#glow)" />
          </svg>
        </div>

        {/* Text Overlay */}
        <div className="mt-6 text-center">
          <p className="text-sm md:text-base text-zinc-400 dark:text-zinc-500">
            after 1 week of using{" "}
            <span className="font-bungee text-[#3B82F6] text-lg md:text-xl">
              PEPECARE
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}

