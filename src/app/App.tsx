import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Heart, ChevronDown, Sparkles } from "lucide-react";
import { Butterfly } from "./components/Butterfly";
import { FloatingHeart } from "./components/FloatingHeart";
import { MemoryGallery } from "./components/MemoryGallery";

const heroImage = "/1.jpeg";
const heroVideo = "/hjhj.mp4";
const backgroundSong = "/03%20-%20Chipo.mp3";

const journeyImages = [
  "/1.jpeg",
  "/ftyf.jpeg",
  "/j.jpeg",
  "/nnnn.jpeg",
  "/tytt.jpeg",
  "/hjhj.mp4",
  "/huyyuyu.mp4",
  "/WhatsApp%20Image%202026-02-13%20at%2010.09.32%20PM.jpeg",
  "/WhatsApp%20Image%202026-02-13%20at%2010.09.33%20PM.jpeg",
  "/WhatsApp%20Image%202026-02-13%20at%2010.10.09%20PM.jpeg",
  "/WhatsApp%20Image%202026-02-13%20at%2010.10.14%20PM.jpeg",
  "/WhatsApp%20Image%202026-02-13%20at%2010.10.18%20PM.jpeg",
];

const fallingImages = [
  "/WhatsApp%20Video%202026-02-13%20at%2010.10.12%20PM.mp4",
  "/WhatsApp%20Video%202026-02-13%20at%2010.10.15%20PM.mp4",
  "/WhatsApp%20Video%202026-02-13%20at%2010.10.17%20PM.mp4",
  "/WhatsApp%20Image%202026-02-13%20at%2010.09.32%20PMvvv.jpeg",
  "/WhatsApp%20Image%202026-02-13%20at%2010.10.05%20PMkk.jpeg",
  "/WhatsApp%20Image%202026-02-13%20at%2010.10.06%20PMnn.jpeg",
  "/WhatsApp%20Image%202026-02-13%20at%2010.10.09%20PMj.jpeg",
  "/WhatsApp%20Image%202026-02-13%20at%2010.10.10%20PMj.jpeg",
  "/WhatsApp%20Image%202026-02-13%20at%2010.10.12%20PM.jpeg",
  "/WhatsApp%20Image%202026-02-13%20at%2010.10.15%20PM.jpeg",
  "/WhatsApp%20Image%202026-02-13%20at%2010.10.16%20PM.jpeg",
  "/WhatsApp%20Image%202026-02-13%20at%2010.10.17%20PM.jpeg",
  "/WhatsApp%20Image%202026-02-13%20at%2010.10.17%20PMh.jpeg",
];

const letterDraft = `hey love,

It has been a journey hey... we have walked through doubt, fear, negativity - we have even walked through people - to get to where we are today. And yet somehow, through all of that, we never let go of each other.

The first time I met you, or rather bumped into you, I remember thinking, *this has to be the most beautiful thing I have ever seen on planet earth.* But what I did not know then was that your beauty went far beyond what my eyes could see. Your heart, your kindness, your strength, and the way you love so effortlessly - that is what truly captured me.

With you, love has never felt confusing. Even in the difficult moments, choosing you has always been the easiest decision I have ever made. You have become my safe place, my peace, and my greatest reminder that real love still exists.

Thank you for standing by me, for believing in us, and for growing with me. Thank you for the laughter, for the late-night talks, for the comfort, and even for the silences that somehow say everything.

I look at us now and I am proud - proud of what we have built, proud of how we continue to fight for each other, and proud to call you mine.

On this Valentine's Day, I want you to know this is only the beginning. There are still so many memories for us to create, so many dreams for us to chase, and so much love for us to give.

If I had to choose again, in every lifetime, in every version of this world - I would still choose you.

I love you deeply, intentionally, and without hesitation. And I cannot wait to see where this beautiful journey takes us next.

Forever yours \u2764\uFE0F`;

export default function App() {
  const [showAnswer, setShowAnswer] = useState(false);
  const [showMemoriesModal, setShowMemoriesModal] = useState(false);
  const [showLetterModal, setShowLetterModal] = useState(false);
  const [isEnvelopeOpen, setIsEnvelopeOpen] = useState(false);
  const [hasReadLetter, setHasReadLetter] = useState(false);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const envelopeTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (envelopeTimerRef.current) {
        window.clearTimeout(envelopeTimerRef.current);
      }
    };
  }, []);

  const scrollToNext = (sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" });
  };

  const toggleMusic = async () => {
    if (!audioRef.current) {
      return;
    }

    if (isMusicPlaying) {
      audioRef.current.pause();
      setIsMusicPlaying(false);
      return;
    }

    try {
      await audioRef.current.play();
      setIsMusicPlaying(true);
    } catch {
      setIsMusicPlaying(false);
    }
  };

  const handleAnswer = (_answer: string) => {
    setShowAnswer(true);
    setShowLetterModal(false);
    setIsEnvelopeOpen(false);

    if (envelopeTimerRef.current) {
      window.clearTimeout(envelopeTimerRef.current);
    }

    envelopeTimerRef.current = window.setTimeout(() => {
      setShowLetterModal(true);
    }, 1800);
  };

  return (
    <div className="app-shell relative min-h-screen overflow-x-hidden">
      {[...Array(8)].map((_, i) => (
        <Butterfly key={`butterfly-${i}`} delay={i * 2} />
      ))}
      {[...Array(15)].map((_, i) => (
        <FloatingHeart key={`heart-${i}`} delay={i * 0.5} size={16 + Math.random() * 20} />
      ))}


      <button
        onClick={toggleMusic}
        className="audio-control fixed top-4 right-4 z-[210] px-4 py-2 text-sm"
      >
        {isMusicPlaying ? "Pause Music" : "Play Music"}
      </button>

      <audio ref={audioRef} src={backgroundSong} loop preload="auto" />

      <section
        id="hero"
        className="relative min-h-screen flex items-center justify-center px-4"
      >
        <video
          className="absolute inset-0 z-0 h-full w-full object-contain bg-black brightness-[0.5]"
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          poster={heroImage}
        >
          <source src={heroVideo} type="video/mp4" />
        </video>
        <div className="hero-overlay absolute inset-0 z-0" />

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="relative z-10 text-center"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{
              duration: 0.8,
              delay: 0.8,
              type: "spring",
              stiffness: 200,
            }}
            className="inline-block mb-6"
          >
            <Heart className="w-20 h-20 text-pink-300 fill-pink-300 animate-pulse" />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1 }}
            className="text-display text-6xl md:text-8xl text-white mb-6"
          >
            Hi Beautiful
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1.5 }}
            className="text-elegant text-xl md:text-2xl text-pink-100 mb-12"
          >
            We've been doing this life thing together lately
            and I've loved every bit of it
          </motion.p>

          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 2 }}
            onClick={() => scrollToNext("journey")}
            className="text-white hover:text-pink-200 transition-colors cursor-pointer"
            whileHover={{ y: 5 }}
            whileTap={{ y: 0 }}
          >
            <ChevronDown className="w-12 h-12 animate-bounce" />
          </motion.button>
        </motion.div>
      </section>

      <section
        id="journey"
        className="relative min-h-screen flex flex-col items-center justify-center py-20 px-4"
      >
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="section-card text-center mb-16 px-8 py-10 max-w-5xl"
        >
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            whileInView={{ scale: 1, rotate: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, type: "spring" }}
            className="inline-block mb-6"
          >
            <Sparkles className="w-16 h-16 text-pink-500" />
          </motion.div>
          <h2 className="text-heading text-5xl md:text-7xl mb-6">
            Our Journey Has Been Amazing
          </h2>
          <p className="text-body-soft text-xl md:text-2xl max-w-3xl mx-auto">
            Every moment with you feels like a dream I never want to wake up from
          </p>
        </motion.div>

        <MemoryGallery images={journeyImages} columns={3} />

        <motion.button
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.5 }}
          onClick={() => scrollToNext("falling")}
          className="mt-12 text-rose-500 hover:text-rose-700 transition-colors cursor-pointer"
          whileHover={{ y: 5 }}
        >
          <ChevronDown className="w-10 h-10 animate-bounce" />
        </motion.button>
      </section>

      <section
        id="falling"
        className="section-soft relative min-h-screen flex flex-col items-center justify-center py-20 px-4"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="section-card text-center mb-16 px-8 py-10 max-w-5xl"
        >
          <motion.div
            animate={{
              scale: [1, 1.2, 1],
              rotate: [0, 5, -5, 0],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              repeatType: "reverse",
            }}
            className="inline-block mb-6"
          >
            <Heart className="w-20 h-20 text-red-500 fill-red-500" />
          </motion.div>
          <h2 className="text-heading text-5xl md:text-7xl mb-6">
            Who Would've Thought
          </h2>
          <p className="text-body-soft text-xl md:text-2xl max-w-3xl mx-auto mb-4">
            But ended up falling so hard
          </p>
          <p className="text-elegant text-lg md:text-xl text-rose-500 max-w-2xl mx-auto italic">
            Every laugh, every touch, every moment made me fall deeper in love with you
          </p>
        </motion.div>

        <MemoryGallery images={fallingImages} columns={3} />

        <motion.button
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.5 }}
          onClick={() => scrollToNext("forever")}
          className="mt-12 text-red-500 hover:text-red-700 transition-colors cursor-pointer"
          whileHover={{ y: 5 }}
        >
          <ChevronDown className="w-10 h-10 animate-bounce" />
        </motion.button>
      </section>

      <section
        id="forever"
        className="relative min-h-screen flex flex-col items-center justify-center py-20 px-4"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-pink-200 via-rose-200 to-red-200 opacity-50" />

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="section-card relative z-10 text-center max-w-4xl px-8 py-12"
        >
          <motion.div
            animate={{
              scale: [1, 1.3, 1],
              rotate: [0, 360],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              repeatType: "reverse",
            }}
            className="inline-block mb-8"
          >
            <Heart className="w-32 h-32 text-pink-500 fill-pink-500" />
          </motion.div>

          <h2 className="text-display text-6xl md:text-8xl text-rose-600 mb-8">
            Be My Forever Valentine?
          </h2>

          <AnimatePresence mode="wait">
            {!showAnswer ? (
              <motion.div
                key="buttons"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.8 }}
                className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-12"
              >
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => handleAnswer("yes")}
                  className="btn-pill btn-primary text-2xl"
                >
                  Yes!
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => handleAnswer("definitely")}
                  className="btn-pill btn-secondary text-2xl"
                >
                  Definitely!
                </motion.button>
              </motion.div>
            ) : (
              <motion.div
                key="response"
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, type: "spring", stiffness: 200 }}
                className="mb-12"
              >
                <motion.p
                  animate={{
                    scale: [1, 1.05, 1],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    repeatType: "reverse",
                  }}
                  className="text-display text-5xl md:text-6xl text-red-600 mb-6"
                >
                  I love you!
                </motion.p>
                <p className="text-elegant text-2xl md:text-3xl text-rose-500">
                  Forever and always, you're my everything
                </p>
              </motion.div>
            )}
          </AnimatePresence>

          
          {hasReadLetter && (
            <motion.button
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => {
                setShowLetterModal(true);
                setIsEnvelopeOpen(true);
              }}
              className="mt-4 btn-pill btn-secondary text-lg"
            >
              Read Letter
            </motion.button>
          )}
        </motion.div>
      </section>

      <AnimatePresence>
        {showLetterModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="cartoon-overlay fixed inset-0 z-[180] flex items-center justify-center p-4"
            onClick={() => {
              setShowLetterModal(false);
              setIsEnvelopeOpen(false);
            }}
          >
            <motion.div
              initial={{ scale: 0.86, y: 24, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.92, y: 16, opacity: 0 }}
              transition={{ duration: 0.35 }}
              className="relative w-full max-w-6xl"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => {
                  setShowLetterModal(false);
                  setIsEnvelopeOpen(false);
                }}
                className="absolute -top-14 right-0 text-white/90 hover:text-white text-4xl z-20"
              >
                x
              </button>

              <div
                className={`cartoon-envelope-shell relative ${isEnvelopeOpen ? "h-[96vh]" : "h-[540px]"}`}
              >
                {!isEnvelopeOpen && (
                  <motion.button
                    type="button"
                    onClick={() => { setIsEnvelopeOpen(true); setHasReadLetter(true); }}
                    className="absolute inset-0 z-10"
                  >
                    <span className="sr-only">Open envelope</span>
                  </motion.button>
                )}

                <motion.div
                  initial={false}
                  animate={isEnvelopeOpen ? { rotateX: -165, y: -8 } : { rotateX: 0, y: 0 }}
                  transition={{ duration: 0.62, ease: "easeInOut" }}
                  className="cartoon-envelope-top absolute inset-x-0 top-0 h-[220px] origin-top"
                  style={{ clipPath: "polygon(0 0, 100% 0, 50% 100%)" }}
                />

                <div
                  className="cartoon-envelope-bottom absolute inset-x-0 bottom-0 h-[250px]"
                  style={{ clipPath: "polygon(0 100%, 50% 20%, 100% 100%)" }}
                />

                {!isEnvelopeOpen && (
                  <p className="cartoon-envelope-note absolute z-10 inset-x-0 top-[245px] text-center">
                    Tap the envelope to open your love letter
                  </p>
                )}

                <AnimatePresence>
                  {isEnvelopeOpen && (
                    <motion.div
                      initial={{ y: 220, opacity: 0, rotate: -1.5 }}
                      animate={{ y: 0, opacity: 1, rotate: 0 }}
                      exit={{ y: 220, opacity: 0 }}
                      transition={{ duration: 0.52 }}
                      className="cartoon-letter absolute z-20 left-[2%] right-[2%] top-[3%] bottom-[2%] p-4 md:p-6 overflow-hidden"
                    >
                      <h3 className="text-3xl md:text-4xl font-semibold mb-3">A Letter For You</h3>
                      <p className="text-[clamp(0.78rem,1.05vw,0.98rem)] font-semibold whitespace-pre-line leading-[1.34]">
                        {letterDraft}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showMemoriesModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 z-[100] flex items-center justify-center p-4"
            onClick={() => setShowMemoriesModal(false)}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="modal-panel p-8 max-w-6xl max-h-[90vh] overflow-y-auto relative"
            >
              <button
                onClick={() => setShowMemoriesModal(false)}
                className="absolute top-4 right-4 text-gray-500 hover:text-gray-700 text-3xl"
              >
                x
              </button>
              <h3 className="text-heading text-4xl md:text-5xl mb-8 text-center">
                Our Beautiful Memories
              </h3>
              <MemoryGallery images={[...journeyImages, ...fallingImages]} columns={4} />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}










