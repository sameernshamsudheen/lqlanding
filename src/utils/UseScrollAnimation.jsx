import { useEffect } from "react";
import gsap from "gsap";
// import SplitText from "gsap/SplitText";
import ScrollTrigger from "gsap/ScrollTrigger";
import Lenis from "lenis"; // or the path you installed it from

gsap.registerPlugin(ScrollTrigger);

const useScrollAnimation = () => {
  useEffect(() => {
    const lenisInstance = new Lenis({ smooth: true });

    lenisInstance.on("scroll", ScrollTrigger.update);
    gsap.ticker.add((time) => lenisInstance.raf(time * 1000));
    gsap.ticker.lagSmoothing(0);

    const spotlightImages = document.querySelector(".imagereveal_spotlight-images");
    const maskContainer = document.querySelector(".imagereveal_mask-container");
    const maskImage = document.querySelector(".imagereveal_mask-img");
    const maskHeader = document.querySelector(".imagereveal_mask-container .finaltext_header .final_text");
    const headlineEls = document.querySelectorAll(".textreveal_headline-sequence .imagereveal_text");

    // let headerSplit = null;
    // if (maskHeader) {
    //   headerSplit = SplitText.create(maskHeader, {
    //     type: "words",
    //     wordsClass: "spotlight-word",
    //   });
    //   gsap.set(headerSplit.words, { opacity: 0 });
    // }

    const onLoadHandler = () => {
      ScrollTrigger.create({
        trigger: ".imagereveal_spotlight",
        start: "top top",
        end: `+=${window.innerHeight * 7}px`,
        pin: true,
        pinSpacing: true,
        scrub: 1,
        markers: true,

        onUpdate: (self) => {
          const progress = self.progress;

          // === 1. Image Grid Scroll + h1 sequence (0.00 to 0.50)
          if (progress >= 0 && progress < 0.5) {
            const imageMoveProgress = progress / 0.5;
            const currentY = 5 + (-100 - 5) * imageMoveProgress;
            gsap.set(spotlightImages, { y: `${currentY}%` });
          } else if (progress >= 0.5) {
            gsap.set(spotlightImages, { y: `-100%` });
          }

          // Headline sequence animation
          const headlineStart = 0.0;
          const headlineEnd = 0.5;
          const totalHeadlines = headlineEls.length;
          const perHeadline = (headlineEnd - headlineStart) / totalHeadlines;

          headlineEls.forEach((el, index) => {
            const start = headlineStart + index * perHeadline;
            const end = start + perHeadline;

            if (progress >= start && progress < end) {
              const localProgress = (progress - start) / perHeadline;
              let opacity = 0;
              if (localProgress < 0.3) {
                opacity = localProgress / 0.3;
              } else if (localProgress > 0.7) {
                opacity = (1 - localProgress) / 0.3;
              } else {
                opacity = 1;
              }
              gsap.set(el, { opacity });
            } else {
              gsap.set(el, { opacity: 0 });
            }
          });

          // === 2. Mask Animation (0.50 to 0.80)
          if (maskContainer && maskImage) {
            if (progress > 0.5 && progress < 0.8) {
              const maskProgress = (progress - 0.5) / 0.3;
              const maskSize = `${maskProgress * 450}%`;
              const imageScale = 1.5 - maskProgress * 0.5;

              maskContainer.style.setProperty("mask-size", maskSize);
              gsap.set(maskImage, { scale: imageScale });
            } else if (progress <= 0.5) {
              maskContainer.style.setProperty("mask-size", "0%");
              gsap.set(maskImage, { scale: 1.5 });
            } else if (progress >= 0.8) {
              maskContainer.style.setProperty("mask-size", "450%");
              gsap.set(maskImage, { scale: 1 });
            }
          }

          // === 3. Final Header Word-by-Word (0.80 to 1.00)
          // if (headerSplit && headerSplit.words.length > 0) {
          //   if (progress > 0.8 && progress < 1.0) {
          //     const textProgress = (progress - 0.8) / 0.2;
          //     const totalWords = headerSplit.words.length;

          //     headerSplit.words.forEach((word, index) => {
          //       const wordRevealProgress = index / totalWords;
          //       gsap.set(word, {
          //         opacity: textProgress > wordRevealProgress ? 1 : 0,
          //       });
          //     });
          //   } else if (progress < 0.8) {
          //     gsap.set(headerSplit.words, { opacity: 0 });
          //   } else if (progress >= 1.0) {
          //     gsap.set(headerSplit.words, { opacity: 1 });
          //   }
          // }
        },
      });
    };

    window.addEventListener("load", onLoadHandler);

    return () => {
      lenisInstance.destroy();
      window.removeEventListener("load", onLoadHandler);
      ScrollTrigger.getAll().forEach((st) => st.kill());
    };
  }, []);
};

export default useScrollAnimation;
