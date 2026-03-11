import { CustomSplitText } from "../../utils/customSplitText";
import gsap from "gsap";
import { smoother } from "../Navbar";

// Suppress trial warnings if using gsap-trial
(gsap.config as any)({ trialWarn: false });

export function initialFX() {
  document.body.style.overflowY = "auto";
  smoother.paused(false);
  document.getElementsByTagName("main")[0].classList.add("main-active");
  gsap.to("body", {
    backgroundColor: "#0a0e17",
    duration: 0.5,
    delay: 1,
  });

  // Split multiple elements
  const landingElements = document.querySelectorAll(".landing-info h3, .landing-intro h2, .landing-intro h1");
  const allChars: HTMLElement[] = [];
  landingElements.forEach(el => {
    const split = new CustomSplitText(el as HTMLElement, {
      type: "chars,lines",
      linesClass: "split-line",
    });
    allChars.push(...split.chars);
  });

  gsap.fromTo(
    allChars,
    { opacity: 0, y: 80, filter: "blur(5px)" },
    {
      opacity: 1,
      duration: 1.2,
      filter: "blur(0px)",
      ease: "power3.inOut",
      y: 0,
      stagger: 0.025,
      delay: 0.3,
    }
  );

  let TextProps = { type: "chars,lines", linesClass: "split-h2" };

  const landingInfoEl = document.querySelector(".landing-h2-info") as HTMLElement;
  var landingText2 = landingInfoEl ? new CustomSplitText(landingInfoEl, TextProps) : null;
  if (landingText2) {
    gsap.fromTo(
      landingText2.chars,
      { opacity: 0, y: 80, filter: "blur(5px)" },
      {
        opacity: 1,
        duration: 1.2,
        filter: "blur(0px)",
        ease: "power3.inOut",
        y: 0,
        stagger: 0.025,
        delay: 0.3,
      }
    );
  }

  gsap.fromTo(
    ".landing-info-h2",
    { opacity: 0, y: 30 },
    {
      opacity: 1,
      duration: 1.2,
      ease: "power1.inOut",
      y: 0,
      delay: 0.8,
    }
  );
  gsap.fromTo(
    [".header", ".icons-section", ".nav-fade"],
    { opacity: 0 },
    {
      opacity: 1,
      duration: 1.2,
      ease: "power1.inOut",
      delay: 0.1,
    }
  );

  const landingH2Info1El = document.querySelector(".landing-h2-info-1") as HTMLElement;
  const landingH21El = document.querySelector(".landing-h2-1") as HTMLElement;
  const landingH22El = document.querySelector(".landing-h2-2") as HTMLElement;

  var landingText3 = landingH2Info1El ? new CustomSplitText(landingH2Info1El, TextProps) : null;
  var landingText4 = landingH21El ? new CustomSplitText(landingH21El, TextProps) : null;
  var landingText5 = landingH22El ? new CustomSplitText(landingH22El, TextProps) : null;

  if (landingText2 && landingText3) {
    LoopText(landingText2, landingText3);
  }
  if (landingText4 && landingText5) {
    LoopText(landingText4, landingText5);
  }
}

function LoopText(Text1: CustomSplitText, Text2: CustomSplitText) {
  var tl = gsap.timeline({ repeat: -1, repeatDelay: 1 });
  const delay = 4;
  const delay2 = delay * 2 + 1;

  tl.fromTo(
    Text2.chars,
    { opacity: 0, y: 80 },
    {
      opacity: 1,
      duration: 1.2,
      ease: "power3.inOut",
      y: 0,
      stagger: 0.1,
      delay: delay,
    },
    0
  )
    .fromTo(
      Text1.chars,
      { y: 80 },
      {
        duration: 1.2,
        ease: "power3.inOut",
        y: 0,
        stagger: 0.1,
        delay: delay2,
      },
      1
    )
    .fromTo(
      Text1.chars,
      { y: 0 },
      {
        y: -80,
        duration: 1.2,
        ease: "power3.inOut",
        stagger: 0.1,
        delay: delay,
      },
      0
    )
    .to(
      Text2.chars,
      {
        y: -80,
        duration: 1.2,
        ease: "power3.inOut",
        stagger: 0.1,
        delay: delay2,
      },
      1
    );
}
