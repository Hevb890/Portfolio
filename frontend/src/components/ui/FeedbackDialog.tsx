"use client";

import { useEffect, useRef, type MouseEvent } from "react";
import s from "../experience.module.css";

interface FeedbackDialogProps {
  open: boolean;
  onClose: () => void;
}

export function FeedbackDialog({ open, onClose }: FeedbackDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [open]);

  const handleBackdropClick = (event: MouseEvent<HTMLDialogElement>) => {
    if (event.target === event.currentTarget) onClose();
  };

  return (
    <dialog
      ref={dialogRef}
      className={s.feedbackDialog}
      aria-labelledby="feedback-dialog-title"
      onClose={onClose}
      onClick={handleBackdropClick}
    >
      <div className={s.feedbackDialogContent}>
        <div className={s.feedbackIcon} aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none">
            <path d="M19.5 11.25a7.25 7.25 0 0 1-7.25 7.25H7l-3.5 2v-9.25a7.25 7.25 0 1 1 16 0Z" />
            <path d="M8.5 11.25h.01M12 11.25h.01M15.5 11.25h.01" />
            <path d="m18.5 2 .55 1.45L20.5 4l-1.45.55L18.5 6l-.55-1.45L16.5 4l1.45-.55L18.5 2Z" />
          </svg>
        </div>
        <p className={s.feedbackBadge}>Coming soon</p>
        <h2 id="feedback-dialog-title" className={s.feedbackDialogTitle}>Feedback is under development</h2>
        <p className={s.feedbackDialogText}>We’re working on a way for you to share your thoughts. Please check back soon.</p>
        <button type="button" className={s.feedbackAction} onClick={onClose} autoFocus>
          Got it
        </button>
      </div>
    </dialog>
  );
}
