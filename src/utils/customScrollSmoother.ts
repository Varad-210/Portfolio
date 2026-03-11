import { gsap } from 'gsap';
import { ScrollSmoother } from 'gsap/ScrollSmoother';

gsap.registerPlugin(ScrollSmoother);

export class CustomScrollSmoother {
  private static instance: ScrollSmoother | null = null;

  static create(config: any): ScrollSmoother {
    if (!CustomScrollSmoother.instance) {
      CustomScrollSmoother.instance = ScrollSmoother.create(config);
    }
    return CustomScrollSmoother.instance;
  }

  static refresh(force?: boolean): void {
    if (CustomScrollSmoother.instance) {
      CustomScrollSmoother.instance.refresh(force);
    }
  }

  static kill(): void {
    if (CustomScrollSmoother.instance) {
      CustomScrollSmoother.instance.kill();
      CustomScrollSmoother.instance = null;
    }
  }

  // Proxy methods for the instance
  static scrollTop(value: number): void {
    if (CustomScrollSmoother.instance) {
      CustomScrollSmoother.instance.scrollTop(value);
    }
  }

  static paused(value: boolean): void {
    if (CustomScrollSmoother.instance) {
      CustomScrollSmoother.instance.paused(value);
    }
  }

  static scrollTo(target: string | number | HTMLElement, smooth?: boolean, position?: string): void {
    if (CustomScrollSmoother.instance) {
      CustomScrollSmoother.instance.scrollTo(target, smooth, position);
    }
  }
}