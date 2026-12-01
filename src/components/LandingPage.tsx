import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';

interface LandingPageProps {
  onEnterShop: () => void;
  onOpenAuth: () => void;
  isLoggedIn: boolean;
  username?: string;
}

export const LandingPage: React.FC<LandingPageProps> = ({
  onEnterShop,
  onOpenAuth,
  isLoggedIn,
  username,
}) => {
  const centerGraphicUrl = 'https://i.postimg.cc/13mVrg7q/ceb96562-3cdf-4f25-858b-6ad78db5924d.png';

  const [isPressed, setIsPressed] = useState(false);

  // Gentle wind chime sound synthesizer (Web Audio API)
  const playWindChime = () => {
    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      if (ctx.state === 'suspended') {
        ctx.resume();
      }

      // Pentatonic crystal wind chime frequencies (E6, G6, A6, C7, D7, E7)
      const notes = [
        { freq: 1567.98, delay: 0 },
        { freq: 2093.00, delay: 0.08 },
        { freq: 1318.51, delay: 0.16 },
        { freq: 2349.32, delay: 0.24 },
        { freq: 1760.00, delay: 0.35 },
        { freq: 2637.02, delay: 0.46 },
      ];

      notes.forEach(({ freq, delay }) => {
        const startTime = ctx.currentTime + delay;

        // Fundamental pure tone (Sine)
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, startTime);

        // Metallic glass chime overtone
        const overtone = ctx.createOscillator();
        const overtoneGain = ctx.createGain();
        overtone.type = 'triangle';
        overtone.frequency.setValueAtTime(freq * 2.76, startTime);

        // Gentle crystalline decay
        gain.gain.setValueAtTime(0, startTime);
        gain.gain.linearRampToValueAtTime(0.18, startTime + 0.006);
        gain.gain.exponentialRampToValueAtTime(0.0001, startTime + 2.0);

        overtoneGain.gain.setValueAtTime(0, startTime);
        overtoneGain.gain.linearRampToValueAtTime(0.05, startTime + 0.005);
        overtoneGain.gain.exponentialRampToValueAtTime(0.0001, startTime + 1.0);

        osc.connect(gain);
        gain.connect(ctx.destination);
        overtone.connect(overtoneGain);
        overtoneGain.connect(ctx.destination);

        osc.start(startTime);
        osc.stop(startTime + 2.05);
        overtone.start(startTime);
        overtone.stop(startTime + 1.05);
      });
    } catch (e) {
      console.warn('AudioContext playback error:', e);
    }
  };

  const handleButtonClick = () => {
    setIsPressed(true);
    playWindChime();
    // Provide a noticeable dynamic color-shift feedback while chimes tinkle before navigating
    setTimeout(() => {
      setIsPressed(false);
      onEnterShop();
    }, 420);
  };

  const wavePathHorizontal =
    'M 0 6 Q 6 1 12 6 T 24 6 T 36 6 T 48 6 T 60 6 T 72 6 T 84 6 T 96 6 T 108 6 T 120 6 T 132 6 T 144 6 T 156 6 T 168 6 T 180 6 T 192 6 T 204 6 T 216 6 T 228 6 T 240 6';
  const wavePathVertical =
    'M 6 0 Q 1 6 6 12 T 6 24 T 6 36 T 6 48 T 6 60 T 6 72 T 6 84 T 6 96 T 6 108 T 6 120 T 6 132 T 6 144 T 6 156 T 6 168';

  return (
    <div
      className="relative h-dvh min-h-[560px] w-full text-[#795653] flex flex-col overflow-hidden selection:bg-[#F6A6B8]/30"
      style={{
        backgroundColor: '#FDE2C8',
        backgroundImage:
          'linear-gradient(to right, #F4BC86 1.5px, transparent 1.5px), linear-gradient(to bottom, #F4BC86 1.5px, transparent 1.5px)',
        backgroundSize: '56px 56px',
      }}
    >
      {/* Crisp Vector Background Decorations matching the retro peach grid design */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden select-none z-0">
        {/* Top-left 5 orange horizontal wavy lines */}
        <svg
          viewBox="0 0 240 76"
          fill="none"
          className="absolute top-[7%] left-0 w-[160px] sm:w-[235px] md:w-[270px] h-auto"
          aria-hidden="true"
        >
          {[0, 15, 30, 45, 60].map((yOffset) => (
            <path
              key={yOffset}
              d={wavePathHorizontal}
              transform={`translate(0, ${yOffset})`}
              stroke="#DF7E2A"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          ))}
        </svg>

        {/* Top-right row of 5 crisp white dots */}
        <div className="absolute top-[9.5%] right-[6%] sm:right-[11%] flex items-center gap-3 sm:gap-4">
          {[0, 1, 2, 3, 4].map((dot) => (
            <span
              key={dot}
              className="w-2.5 h-2.5 sm:w-3.5 sm:h-3.5 rounded-full bg-white"
            />
          ))}
        </div>

        {/* Mid-left single white accent dot */}
        <span className="absolute top-[66%] left-[2.5%] sm:left-[3.5%] w-3 h-3 sm:w-3.5 sm:h-3.5 rounded-full bg-white" />

        {/* Mid-right short orange wavy line */}
        <svg
          viewBox="0 0 84 14"
          fill="none"
          className="absolute top-[41%] right-0 w-[56px] sm:w-[78px] h-auto"
          aria-hidden="true"
        >
          <path
            d="M 0 7 Q 6 2 12 7 T 24 7 T 36 7 T 48 7 T 60 7 T 72 7 T 84 7"
            stroke="#DF7E2A"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>

        {/* Bottom-left 4 vertical orange wavy lines */}
        <svg
          viewBox="0 0 64 168"
          fill="none"
          className="absolute bottom-0 left-[4%] sm:left-[6.5%] w-[46px] sm:w-[62px] h-auto"
          aria-hidden="true"
        >
          {[0, 16, 32, 48].map((xOffset) => (
            <path
              key={xOffset}
              d={wavePathVertical}
              transform={`translate(${xOffset}, 0)`}
              stroke="#DF7E2A"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          ))}
        </svg>

        {/* Bottom-right crisp white dot cluster */}
        <div className="absolute bottom-[1.5%] right-[1.5%] sm:right-[2.5%] grid grid-cols-4 gap-3 sm:gap-4">
          {Array.from({ length: 16 }).map((_, idx) => {
            const row = Math.floor(idx / 4);
            const col = idx % 4;
            const visible = col === 3 || row >= 2;
            return (
              <span
                key={idx}
                className={`w-2.5 h-2.5 sm:w-3.5 sm:h-3.5 rounded-full ${
                  visible ? 'bg-white' : 'bg-transparent'
                }`}
              />
            );
          })}
        </div>
      </div>

      {/* Top Banner Navigation */}
      <header className="relative z-20 shrink-0 w-full px-4 sm:px-8 pt-3 pb-1.5 flex items-center justify-end max-w-7xl mx-auto">
        <div className="flex items-center gap-3">
          {isLoggedIn ? (
            <div className="flex items-center gap-2.5 sm:gap-3">
              <span
                className="text-xs font-normal italic bg-white/85 backdrop-blur-xs px-3 py-1.5 rounded-full border border-[#526C91]/20 shadow-2xs"
                style={{
                  color: '#FF7E7E',
                  fontFamily: "'Cal Sans', sans-serif",
                  fontWeight: 'normal',
                  fontStyle: 'italic',
                }}
              >
                Chào mừng, {username} 🌸
              </span>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <button
                onClick={onOpenAuth}
                className="py-2 px-3.5 rounded-xl border border-[#795653]/30 hover:bg-[#795653]/5 font-bold text-xs transition-colors cursor-pointer bg-white/85 backdrop-blur-xs"
                style={{ fontFamily: "'Cal Sans', sans-serif", color: '#E13F7C' }}
              >
                Đăng Nhập / Đăng Ký
              </button>
              <button
                onClick={onEnterShop}
                className="py-2 px-4 rounded-xl hover:bg-[#f391a6] font-bold text-xs shadow-xs border border-[#A6536A]/30 transition-all flex items-center gap-1.5 cursor-pointer"
                style={{ fontFamily: "'Cal Sans', sans-serif", color: '#E13F7C', backgroundColor: '#FFC0DE' }}
              >
                <span>Xem Quầy Cá</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
        </div>
      </header>

      {/* Main Hero Section: Square compact frame on mobile, full rectangular folder frame on desktop */}
      <main className="relative z-10 flex-1 min-h-0 w-full flex items-center justify-center px-4 sm:px-8 md:px-14 pt-1 pb-4 sm:pb-6">
        <div className="relative w-full max-w-[400px] sm:max-w-[1060px] aspect-square sm:aspect-auto h-auto sm:h-full max-h-[calc(100dvh-110px)] sm:max-h-[680px] flex flex-col min-h-0">
          {/* Retro Folder Top Tab Bar with 3 Coral-Pink Hearts */}
          <div className="relative h-[40px] sm:h-[54px] shrink-0 w-full flex items-end">
            {/* Subtle single orange wavy line perched above the left tab edge */}
            <svg
              viewBox="0 0 180 14"
              fill="none"
              className="hidden sm:block absolute top-[4px] left-[33%] md:left-[35%] w-[150px] md:w-[195px] h-auto pointer-events-none"
              aria-hidden="true"
            >
              <path
                d="M 0 7 Q 6 2 12 7 T 24 7 T 36 7 T 48 7 T 60 7 T 72 7 T 84 7 T 96 7 T 108 7 T 120 7 T 132 7 T 144 7 T 156 7 T 168 7 T 180 7"
                stroke="#DF7E2A"
                strokeWidth="2.3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>

            {/* Left lower cream-yellow bar */}
            <div className="flex-1 h-1/2 bg-[#FDF0B5] border-t-[1.5px] border-l-[1.5px] border-[#443D37] rounded-tl-[12px]" />

            {/* Crisp diagonal slant connecting lower left bar to raised right heart tab */}
            <svg
              viewBox="0 0 44 54"
              preserveAspectRatio="none"
              className="w-[30px] sm:w-[44px] h-full shrink-0 -mx-[1px] z-10"
              aria-hidden="true"
            >
              <path
                d="M 0 27.75 L 2 27.75 Q 8 27.75 12.5 22.8 L 29.5 4.2 Q 33.5 0.75 39.5 0.75 L 44 0.75 L 44 54 L 0 54 Z"
                fill="#FDF0B5"
              />
              <path
                d="M 0 27.75 L 2 27.75 Q 8 27.75 12.5 22.8 L 29.5 4.2 Q 33.5 0.75 39.5 0.75 L 44 0.75"
                fill="none"
                stroke="#443D37"
                strokeWidth="1.5"
                vectorEffect="non-scaling-stroke"
              />
            </svg>

            {/* Raised right tab containing 3 coral-pink hearts */}
            <div className="w-[136px] sm:w-[216px] md:w-[258px] h-full bg-[#FDF0B5] border-t-[1.5px] border-r-[1.5px] border-[#443D37] rounded-tr-[12px] flex items-center justify-evenly px-2.5 sm:px-5">
              {[0, 1, 2].map((heart) => (
                <svg
                  key={heart}
                  viewBox="0 0 28 26"
                  className="w-5 h-5 sm:w-7 sm:h-7 md:w-8 md:h-8 shrink-0"
                  aria-hidden="true"
                >
                  <path
                    d="M14 23.2 C14 23.2 2.6 16.0 2.6 8.8 C2.6 5.0 5.5 2.2 9.1 2.2 C11.3 2.2 13.1 3.3 14 5.0 C14.9 3.3 16.7 2.2 18.9 2.2 C22.5 2.2 25.4 5.0 25.4 8.8 C25.4 16.0 14 23.2 14 23.2 Z"
                    fill="#F6858B"
                    stroke="#443D37"
                    strokeWidth="1.5"
                    strokeLinejoin="round"
                  />
                </svg>
              ))}
            </div>
          </div>

          {/* Cool Light-Gray Outer Window Frame */}
          <div className="flex-1 min-h-0 bg-[#EEF1F5] border-[1.5px] border-[#443D37] rounded-b-[14px] p-2.5 sm:p-5 md:p-6 flex flex-col">
            {/* Inner Butter-Yellow Canvas */}
            <div
              className="flex-1 min-h-0 w-full rounded-[12px] border-[1.5px] border-[#443D37] flex flex-col items-center justify-center px-3 sm:px-8 py-3 sm:py-6 overflow-hidden relative"
              style={{
                background:
                  'linear-gradient(135deg, #FEF5C4 0%, #FDEEA0 52%, #FCE585 100%)',
              }}
            >
              {/* Center Artwork Logo */}
              <div
                className="w-[348.188px] max-w-full h-[196px] shrink-0 sm:w-full sm:h-auto sm:flex-1 sm:shrink min-h-0 flex items-center justify-center"
                style={{ marginRight: '26px' }}
              >
                <img
                  src={centerGraphicUrl}
                  alt="Mèo Mê Cá Khô Artwork"
                  referrerPolicy="no-referrer"
                  className="max-h-full max-w-[98%] sm:max-w-[92%] md:max-w-[88%] w-full h-full object-contain scale-[1.08] sm:scale-[1.1] drop-shadow-lg select-none pointer-events-none transition-transform duration-300"
                  onError={(e) => {
                    (e.currentTarget as HTMLElement).style.display = 'none';
                  }}
                />
              </div>

              {/* Compact 3D Peach-Orange (Cam Đào) Liquid Glass Arrow Button anchored to bottom-right corner */}
              <div className="absolute bottom-3 right-3 sm:bottom-5 sm:right-6 z-20 flex items-center justify-center">
                {/* Soft expanding peach-orange aura ring to draw attention */}
                <span
                  aria-hidden="true"
                  className="landing-arrow-aura pointer-events-none absolute inset-0 rounded-full"
                  style={{
                    background:
                      'radial-gradient(circle, rgba(255, 142, 92, 0.52) 0%, rgba(255, 118, 84, 0.18) 55%, rgba(255, 118, 84, 0) 75%)',
                  }}
                />

                {/* Cute twinkling sparkle near the arrowhead */}
                <span
                  aria-hidden="true"
                  className="animate-star-twinkle pointer-events-none absolute -top-2 -right-1 text-[#FF7A48] text-xs sm:text-sm select-none drop-shadow-2xs"
                >
                  ✦
                </span>

                <button
                  onClick={handleButtonClick}
                  aria-label="Vào Quầy Cá"
                  title="Vào Quầy Cá"
                  className={`landing-arrow-btn relative w-[66px] h-[46px] sm:w-[82px] sm:h-[54px] bg-transparent border-0 p-0 flex items-center justify-center cursor-pointer select-none focus:outline-hidden ${
                    isPressed ? 'btn-pressed' : ''
                  }`}
                >
                  {/* Crisp Compact Vector Arrow Shape in Vivid Peach-Orange (Cam Đào) */}
                  <svg
                    viewBox="0 0 80 54"
                    className="w-full h-full pointer-events-none"
                    aria-hidden="true"
                  >
                    <defs>
                      <clipPath id="landing-arrow-clip">
                        <path d="M 11 14 L 42 14 L 42 7 Q 42 2.5 46.2 5 L 74.5 24 Q 78 27 74.5 30 L 46.2 49 Q 42 51.5 42 47 L 42 40 L 11 40 Q 3 40 3 32 L 3 22 Q 3 14 11 14 Z" />
                      </clipPath>
                      <linearGradient id="arrow-glass-rest" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#FFBC85" />
                        <stop offset="45%" stopColor="#FF8E66" />
                        <stop offset="100%" stopColor="#FF6B57" />
                      </linearGradient>
                      <linearGradient id="arrow-glass-pressed" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#FF9666" />
                        <stop offset="45%" stopColor="#F45D48" />
                        <stop offset="100%" stopColor="#E04646" />
                      </linearGradient>
                      <linearGradient id="arrow-top-gloss" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.68" />
                        <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.02" />
                      </linearGradient>
                      <linearGradient id="arrow-shimmer-grad" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#FFF5E6" stopOpacity="0" />
                        <stop offset="25%" stopColor="#FFE0B5" stopOpacity="0.52" />
                        <stop offset="50%" stopColor="#FFFFFF" stopOpacity="0.95" />
                        <stop offset="75%" stopColor="#FFD2A6" stopOpacity="0.52" />
                        <stop offset="100%" stopColor="#FFF5E6" stopOpacity="0" />
                      </linearGradient>
                    </defs>

                    <g clipPath="url(#landing-arrow-clip)">
                      {/* Vivid peach-orange liquid glass arrow body */}
                      <rect
                        x="0"
                        y="0"
                        width="80"
                        height="54"
                        fill={isPressed ? 'url(#arrow-glass-pressed)' : 'url(#arrow-glass-rest)'}
                      />
                      {/* Top glass specular highlight */}
                      <rect
                        x="0"
                        y="0"
                        width="80"
                        height="26"
                        fill="url(#arrow-top-gloss)"
                        opacity={isPressed ? 0.35 : 0.85}
                      />
                      {/* Bright pearl-peach shimmer sweep */}
                      <rect
                        className="landing-arrow-shimmer"
                        x="0"
                        y="-4"
                        width="32"
                        height="62"
                        fill="url(#arrow-shimmer-grad)"
                      />
                    </g>

                    {/* Glossy white inner bevel */}
                    <path
                      d="M 11 14 L 42 14 L 42 7 Q 42 2.5 46.2 5 L 74.5 24 Q 78 27 74.5 30 L 46.2 49 Q 42 51.5 42 47 L 42 40 L 11 40 Q 3 40 3 32 L 3 22 Q 3 14 11 14 Z"
                      fill="none"
                      stroke="rgba(255, 255, 255, 0.9)"
                      strokeWidth="2.4"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};
