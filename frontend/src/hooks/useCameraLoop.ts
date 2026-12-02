"use client";

import { useEffect, type MutableRefObject, type RefObject } from "react";
import { clamp, computeCameraPose, easeInOut, type CameraPose } from "@/lib/graph";
import type { MotionState } from "@/types/motion";
import type { GraphNode } from "@/types/portfolio";

interface CameraLoopOptions {
  nodes: readonly GraphNode[];
  worldRef: RefObject<SVGGElement>;
  markerRef: RefObject<SVGCircleElement>;
  barRef: RefObject<HTMLDivElement>;
  motion: MutableRefObject<MotionState>;
  navigationTarget: MutableRefObject<number | null>;
  onActiveChange: (index: number) => void;
}

interface CameraTransition {
  targetIndex: number | null;
  from: CameraPose;
  to: CameraPose;
  startedAt: number;
  duration: number;
}

/**
 * Drives the 2D camera from window scroll. DOM updates are applied imperatively
 * each frame so scrolling never triggers React renders; React state only changes
 * when the active node changes.
 */
export function useCameraLoop({
  nodes,
  worldRef,
  markerRef,
  barRef,
  motion,
  navigationTarget,
  onActiveChange,
}: CameraLoopOptions): void {
  useEffect(() => {
    let frame = 0;
    let lastY = window.scrollY;
    let lastFrameTime = 0;
    let cameraProgress: number | null = null;
    let renderedPose: CameraPose | null = null;
    let transition: CameraTransition | null = null;
    let velocity = 0;
    let lastActive = -1;
    const last = nodes.length - 1;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const cancelNavigation = (event: Event) => {
      if (event.type === "keydown") {
        const keyboardEvent = event as KeyboardEvent;
        const key = keyboardEvent.key;
        if (!["ArrowDown", "ArrowUp", "PageDown", "PageUp", "Home", "End", " "].includes(key)) return;
        if (
          key === " " &&
          keyboardEvent.target instanceof Element &&
          keyboardEvent.target.closest('[role="button"], button, a')
        ) return;
      }
      if (navigationTarget.current === null) return;
      navigationTarget.current = null;
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      onActiveChange(Math.round(clamp(window.scrollY / maxScroll, 0, 1) * last));
    };

    const tick = () => {
      const now = performance.now();
      const elapsed = lastFrameTime === 0 ? 0 : Math.min(now - lastFrameTime, 64);
      lastFrameTime = now;

      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const y = window.scrollY;
      const delta = y - lastY;
      lastY = y;

      const progress = clamp(y / maxScroll, 0, 1);
      if (cameraProgress === null) cameraProgress = progress;
      else {
        const smoothing = reduceMotion ? 1 : 1 - Math.exp(-elapsed / 90);
        cameraProgress += (progress - cameraProgress) * smoothing;
      }
      velocity += (Math.min(1, Math.abs(delta) / 30) - velocity) * 0.15;

      const target = navigationTarget.current;
      const currentPose = renderedPose ?? computeCameraPose(nodes, progress, window.innerWidth, window.innerHeight);
      if (target !== null && transition?.targetIndex !== target) {
        transition = {
          targetIndex: target,
          from: currentPose,
          to: computeCameraPose(nodes, last > 0 ? target / last : 0, window.innerWidth, window.innerHeight),
          startedAt: now,
          duration: reduceMotion ? 0 : 800,
        };
      } else if (target === null && transition?.targetIndex !== null && transition !== null) {
        transition = {
          targetIndex: null,
          from: currentPose,
          to: computeCameraPose(nodes, progress, window.innerWidth, window.innerHeight),
          startedAt: now,
          duration: reduceMotion ? 0 : 350,
        };
      } else if (target === null && transition?.targetIndex === null) {
        transition.to = computeCameraPose(nodes, progress, window.innerWidth, window.innerHeight);
      }

      let pose: CameraPose;
      if (transition) {
        const transitionProgress = transition.duration === 0
          ? 1
          : clamp((now - transition.startedAt) / transition.duration, 0, 1);
        const eased = easeInOut(transitionProgress);
        pose = {
          transform: "",
          translateX: transition.from.translateX + (transition.to.translateX - transition.from.translateX) * eased,
          translateY: transition.from.translateY + (transition.to.translateY - transition.from.translateY) * eased,
          scale: transition.from.scale + (transition.to.scale - transition.from.scale) * eased,
          x: transition.from.x + (transition.to.x - transition.from.x) * eased,
          y: transition.from.y + (transition.to.y - transition.from.y) * eased,
          segmentT: transitionProgress,
        };
        pose.transform = `translate(${pose.translateX} ${pose.translateY}) scale(${pose.scale})`;

        if (transitionProgress >= 1) {
          if (transition.targetIndex === null) {
            transition = null;
            cameraProgress = progress;
          } else {
            pose = transition.to;
          }
        }
      } else {
        pose = computeCameraPose(nodes, cameraProgress, window.innerWidth, window.innerHeight);
      }
      renderedPose = pose;
      worldRef.current?.setAttribute("transform", pose.transform);

      const marker = markerRef.current;
      if (marker) {
        marker.setAttribute("cx", String(pose.x));
        marker.setAttribute("cy", String(pose.y));
        marker.setAttribute("r", pose.segmentT > 0 && pose.segmentT < 1 ? "9" : "0");
      }
      if (barRef.current) barRef.current.style.transform = `scaleX(${progress})`;

      const exact = progress * last;
      motion.current.velocity = velocity;
      motion.current.direction = delta < 0 ? -1 : delta > 0 ? 1 : motion.current.direction;
      motion.current.atNode = Math.abs(exact - Math.round(exact)) < 0.1 && velocity < 0.15;

      const active = Math.round(exact);
      if (active !== lastActive) {
        lastActive = active;
        if (navigationTarget.current === null) onActiveChange(active);
      }

      if (target !== null) {
        const targetScroll = last > 0 ? (target / last) * maxScroll : 0;
        if (
          transition?.targetIndex === target &&
          now - transition.startedAt >= transition.duration &&
          Math.abs(y - targetScroll) < 2
        ) {
          navigationTarget.current = null;
          transition = null;
        }
      }
      frame = requestAnimationFrame(tick);
    };

    window.addEventListener("wheel", cancelNavigation, { passive: true });
    window.addEventListener("touchstart", cancelNavigation, { passive: true });
    window.addEventListener("keydown", cancelNavigation);
    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("wheel", cancelNavigation);
      window.removeEventListener("touchstart", cancelNavigation);
      window.removeEventListener("keydown", cancelNavigation);
    };
  }, [nodes, worldRef, markerRef, barRef, motion, navigationTarget, onActiveChange]);
}
