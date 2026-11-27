import { useSyncExternalStore, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

export interface ToastData {
  /** Change the id to replay the entrance and restart the timer. */
  id: number;
  type: "success" | "error";
  title: string;
  message: ReactNode;
}

const STYLES = {
  success: { icon: "check_circle", badge: "bg-emerald-500/15 text-emerald-600", bar: "bg-emerald-500" },
  error: { icon: "error", badge: "bg-error-container text-error", bar: "bg-error" },
};

/**
 * Corner notification. Success closes itself when the progress bar runs out
 * (paused on hover or keyboard focus); errors stay until dismissed.
 */
const noopSubscribe = () => () => {};

export const Toast = ({ toast, onClose }: { toast: ToastData | null; onClose: () => void }) => {
  const reduce = useReducedMotion();
  const offset = reduce ? { opacity: 0 } : { opacity: 0, x: 48, scale: 0.96 };
  // False while pre-rendering and hydrating (there is no document.body to
  // portal into on the server), true from the first client render after.
  const isClient = useSyncExternalStore(noopSubscribe, () => true, () => false);

  if (!isClient) return null;

  return createPortal(
    <div
      aria-live="polite"
      className="pointer-events-none fixed inset-x-4 top-24 z-[100] flex justify-end sm:left-auto sm:right-6 md:top-28"
    >
      <AnimatePresence mode="wait">
        {toast && (
          <motion.div
            key={toast.id}
            role={toast.type === "error" ? "alert" : "status"}
            initial={offset}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={offset}
            transition={{ type: "spring", stiffness: 380, damping: 30 }}
            className="group pointer-events-auto relative w-full overflow-hidden rounded-xl border border-outline-variant/40 bg-surface-container-lowest/95 shadow-2xl backdrop-blur-md sm:w-96"
          >
            <div className="flex items-start gap-4 p-5">
              <span
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${STYLES[toast.type].badge}`}
              >
                <span
                  aria-hidden="true"
                  className="material-symbols-outlined"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  {STYLES[toast.type].icon}
                </span>
              </span>
              <div className="min-w-0 flex-1">
                <p className="font-headline text-base font-bold text-on-surface">{toast.title}</p>
                <div className="mt-1 font-body text-sm leading-relaxed text-on-surface-variant">
                  {toast.message}
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close notification"
                className="cursor-pointer rounded-full p-1 text-on-surface-variant transition-colors hover:bg-surface-container hover:text-on-surface"
              >
                <span aria-hidden="true" className="material-symbols-outlined block text-lg">
                  close
                </span>
              </button>
            </div>
            {toast.type === "success" && (
              <div
                onAnimationEnd={onClose}
                className={`toast-progress h-1 origin-left group-hover:[animation-play-state:paused] group-focus-within:[animation-play-state:paused] ${STYLES[toast.type].bar}`}
              />
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>,
    document.body,
  );
};
