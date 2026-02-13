import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

interface MemoryGalleryProps {
  images: string[];
  autoplay?: boolean;
  speed?: number;
  columns?: number;
}

const isVideoFile = (src: string) => /\.(mp4|webm|ogg)(\?|#|$)/i.test(src);

export function MemoryGallery({ images, autoplay = true, speed = 3000 }: MemoryGalleryProps) {
  const [openImage, setOpenImage] = useState<string | null>(null);

  const settings = {
    dots: true,
    infinite: true,
    speed: 700,
    slidesToShow: 1,
    slidesToScroll: 1,
    centerMode: true,
    centerPadding: "92px",
    autoplay,
    autoplaySpeed: speed,
    pauseOnHover: true,
    cssEase: "ease-in-out",
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          centerPadding: "56px",
        },
      },
      {
        breakpoint: 640,
        settings: {
          centerPadding: "20px",
          arrows: false,
        },
      },
    ],
  };

  return (
    <>
      <div className="w-full max-w-4xl px-2 md:px-3 memory-carousel memory-carousel--peek">
        <Slider {...settings}>
          {images.map((image, index) => {
            const isVideo = isVideoFile(image);

            return (
              <div key={index} className="px-1 md:px-2">
                <motion.button
                  type="button"
                  initial={{ opacity: 0, scale: 0.96 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45 }}
                  onClick={() => setOpenImage(image)}
                  className="memory-media-card relative aspect-[16/9] max-h-[380px] w-full rounded-3xl overflow-hidden cursor-pointer border border-white/45 bg-white/10 backdrop-blur-sm"
                >
                  {isVideo ? (
                    <video
                      src={image}
                      className="w-full h-full object-contain bg-black/75"
                      muted
                      autoPlay
                      loop
                      playsInline
                      preload="metadata"
                    />
                  ) : (
                    <ImageWithFallback
                      src={image}
                      alt={`Memory ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-3 md:p-4 text-white text-center">
                    <p className="text-base md:text-lg text-elegant">Memory {index + 1}</p>
                  </div>
                </motion.button>
              </div>
            );
          })}
        </Slider>
      </div>

      <AnimatePresence>
        {openImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] bg-black/90 flex items-center justify-center p-4"
            onClick={() => setOpenImage(null)}
          >
            <motion.button
              type="button"
              className="absolute top-5 right-5 text-white text-4xl leading-none"
              onClick={() => setOpenImage(null)}
              aria-label="Close image"
            >
              x
            </motion.button>
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="max-w-6xl max-h-[90vh] w-full h-full rounded-2xl overflow-hidden border border-white/35 bg-black/60 shadow-[0_20px_60px_rgba(0,0,0,0.5)]"
              onClick={(e) => e.stopPropagation()}
            >
              {isVideoFile(openImage) ? (
                <video
                  src={openImage}
                  className="w-full h-full object-contain bg-black"
                  controls
                  autoPlay
                  playsInline
                />
              ) : (
                <ImageWithFallback
                  src={openImage}
                  alt="Opened memory"
                  className="w-full h-full object-contain bg-black"
                />
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

