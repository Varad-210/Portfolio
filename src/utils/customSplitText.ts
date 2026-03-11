import { gsap } from 'gsap';
import { SplitText } from 'gsap/SplitText';

gsap.registerPlugin(SplitText);

export class CustomSplitText {
  private instance: SplitText;

  constructor(element: HTMLElement, config: any) {
    this.instance = new SplitText(element, config);
  }

  get words(): HTMLElement[] {
    return this.instance.words as HTMLElement[];
  }

  get chars(): HTMLElement[] {
    return this.instance.chars as HTMLElement[];
  }

  get lines(): HTMLElement[] {
    return this.instance.lines as HTMLElement[];
  }

  revert(): void {
    this.instance.revert();
  }
}