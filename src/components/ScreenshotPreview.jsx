import { useRef } from "react";

export default function ScreenshotPreview({ src, label, description, className = "" }) {
  const viewer = useRef(null);
  const trigger = useRef(null);

  return (
    <>
      <button
        ref={trigger}
        type="button"
        className={`project-screenshot ${className}`}
        aria-label={`View ${description}`}
        aria-haspopup="dialog"
        onClick={() => viewer.current.showModal()}
      >
        <img className="project-image" src={src} alt="" loading="lazy" />
        <span>{label}</span>
      </button>

      <dialog
        ref={viewer}
        className="screenshot-viewer"
        aria-label={description}
        onClose={() => trigger.current.focus({ preventScroll: true })}
      >
        <div className="screenshot-viewer-toolbar">
          <button type="button" autoFocus onClick={() => viewer.current.close()}>
            Close
          </button>
        </div>
        <img className="screenshot-viewer-image" src={src} alt={description} loading="lazy" />
      </dialog>
    </>
  );
}
