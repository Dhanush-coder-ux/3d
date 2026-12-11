import { useEffect, useRef } from "react";
import gsap from "gsap";
import { MailOpen, X } from "lucide-react";
import { birthdayContent } from "../../data/birthdayContent";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import { useExperienceStore } from "../../store/experienceStore";
import { soundEngine } from "../audio/SoundEngine";
import { RevealText } from "../animations/RevealText";

export function Scene6Letter() {
  const letterOpened = useExperienceStore((s) => s.letterOpened);
  const setLetterOpened = useExperienceStore((s) => s.setLetterOpened);
  const reducedMotion = useReducedMotion();
  const letterPaperRef = useRef<HTMLDivElement>(null);

  const paragraphs = birthdayContent.letter.message.split("\n\n");

  const handleOpenEnvelope = () => {
    setLetterOpened(true);
    soundEngine.playEnvelopeChime();
  };

  useEffect(() => {
    if (!letterOpened || !letterPaperRef.current || reducedMotion) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        letterPaperRef.current,
        { opacity: 0, y: 28, scale: 0.95 },
        { opacity: 1, y: 0, scale: 1, duration: 0.75, ease: "power3.out" }
      );
      gsap.fromTo(
        ".letter-line",
        { opacity: 0, y: 12 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          stagger: 0.16,
          delay: 0.2,
          ease: "power2.out",
        }
      );
    }, letterPaperRef);
    return () => ctx.revert();
  }, [letterOpened, reducedMotion]);

  return (
    <section
      id="scene-5"
      data-scene-index="5"
      className="relative z-10 flex min-h-dvh w-full flex-col items-center justify-center px-5 py-24"
    >
      <RevealText className="mb-10 text-center">
        <h2 className="font-display text-champagne-glow text-3xl font-medium text-pearl sm:text-5xl">
          {birthdayContent.letter.headline}
        </h2>
      </RevealText>

      {!letterOpened ? (
        <div className="flex flex-col items-center">
          <button
            type="button"
            onClick={handleOpenEnvelope}
            aria-label="Open personal birthday letter"
            className="animate-float-slow group relative flex h-52 w-80 max-w-[86vw] items-center justify-center rounded-2xl border border-champagne/45 bg-gradient-to-br from-[#2b1a4a]/85 via-[#201238]/90 to-[#311a47]/85 shadow-[0_24px_60px_rgba(8,3,18,0.75)] backdrop-blur-md transition duration-300 hover:border-champagne active:scale-[0.98] sm:h-60 sm:w-96"
          >
            {/* Envelope flap */}
            <div
              className="pointer-events-none absolute top-0 right-0 left-0 h-28 border-b border-champagne/25 bg-gradient-to-b from-white/10 to-transparent"
              style={{ clipPath: "polygon(0 0, 50% 92%, 100% 0)" }}
            />

            {/* Champagne gold wax seal */}
            <div className="relative z-10 flex h-16 w-16 items-center justify-center rounded-full border border-champagne-bright/60 bg-gradient-to-br from-[#f6dca8] to-[#c79a4b] text-[#28163a] shadow-[0_0_26px_rgba(243,213,155,0.6)] transition-transform duration-300 group-hover:scale-110">
              <span className="font-display text-2xl font-bold">
                {birthdayContent.letter.sealInitial}
              </span>
            </div>
          </button>

          <p className="mt-5 flex items-center gap-2 text-xs tracking-wider text-champagne/85">
            <MailOpen className="h-4 w-4" />
            <span>{birthdayContent.letter.tapHint}</span>
          </p>
        </div>
      ) : (
        <div
          onClick={() => setLetterOpened(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0d061a]/75 p-4 backdrop-blur-lg"
        >
          <div
            ref={letterPaperRef}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[85vh] w-full max-w-lg overflow-y-auto rounded-3xl border border-champagne/45 bg-gradient-to-b from-[#fffaf2] via-[#fdf3e7] to-[#f8e7ea] p-7 text-[#2b1a3f] shadow-[0_30px_80px_rgba(0,0,0,0.65)] sm:p-10"
          >
            <button
              type="button"
              onClick={() => setLetterOpened(false)}
              aria-label="Fold letter"
              className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-full bg-[#2b1a3f]/10 text-[#2b1a3f] transition hover:bg-[#2b1a3f]/20"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="space-y-4">
              {paragraphs.map((para, i) => (
                <p
                  key={i}
                  className="letter-line font-script text-2xl leading-relaxed text-[#38214f] sm:text-[26px]"
                >
                  {para}
                </p>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
