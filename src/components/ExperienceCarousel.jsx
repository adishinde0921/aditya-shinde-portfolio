import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";

function ExperienceCarousel({ images, alt }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion || paused || hovered || images.length <= 1) return;
    const timer = setInterval(() => {
      setCurrentIndex(index => (index + 1) % images.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [images.length, paused, hovered, reduceMotion]);

  const selectImage = (index) => {
    setPaused(true);
    setCurrentIndex(index);
  };
  const controlClass = "absolute top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/70 text-ivory transition-colors hover:bg-bronze hover:text-night";

  if (!images.length) return null;

  return (
    <div
      className="relative mt-6 min-w-0"
      role="region"
      aria-roledescription="carousel"
      aria-label={alt}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocusCapture={event => {
        if (!event.target.closest("[data-rotation-control]")) setPaused(true);
      }}
      onKeyDown={event => {
        if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
          event.preventDefault();
          selectImage((currentIndex + (event.key === "ArrowLeft" ? -1 : 1) + images.length) % images.length);
        }
      }}
    >
      <div className="relative aspect-video overflow-hidden rounded-xl bg-night">
        <motion.img
          key={currentIndex}
          src={images[currentIndex]}
          alt={`${alt} — image ${currentIndex + 1} of ${images.length}`}
          className="absolute inset-0 h-full w-full object-contain"
          initial={{ opacity: reduceMotion ? 1 : 0.7 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.25 }}
          loading="lazy"
          decoding="async"
        />
        {images.length > 1 && <>
          <button type="button" aria-label="Previous image" className={`${controlClass} left-2 sm:left-4`} onClick={() => selectImage((currentIndex - 1 + images.length) % images.length)}>
            <ChevronLeft size={20} aria-hidden="true" />
          </button>
          <button type="button" aria-label="Next image" className={`${controlClass} right-2 sm:right-4`} onClick={() => selectImage((currentIndex + 1) % images.length)}>
            <ChevronRight size={20} aria-hidden="true" />
          </button>
        </>}
      </div>
      {images.length > 1 && (
        <div className="mt-2 flex flex-wrap items-center justify-center gap-1">
          {images.map((image, index) => (
            <button key={image} type="button" onClick={() => selectImage(index)} aria-label={`Go to image ${index + 1}`} aria-current={index === currentIndex ? "true" : undefined} className="flex h-9 min-w-8 items-center justify-center rounded-full">
              <span aria-hidden="true" className={`h-2 rounded-full transition-all ${currentIndex === index ? "w-6 bg-bronze" : "w-2 bg-white/30"}`} />
            </button>
          ))}
          {!reduceMotion && (
            <button type="button" aria-label={paused ? "Play slideshow" : "Pause slideshow"} data-rotation-control onClick={() => { if (paused) setHovered(false); setPaused(value => !value); }} className="flex h-9 w-9 items-center justify-center rounded-full text-bronze hover:bg-white/10">
              {paused ? <Play size={15} aria-hidden="true" /> : <Pause size={15} aria-hidden="true" />}
            </button>
          )}
        </div>
      )}
    </div>
  );
}

export default ExperienceCarousel;
