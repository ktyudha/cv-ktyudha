import {
  FunctionComponent,
  ReactNode,
  useEffect,
  useRef,
  useState,
} from "react";

type Props = {
  open: boolean;
  onClose: () => void;
  title?: string;
  children: ReactNode;
};

const CLOSE_DISTANCE = 100;

/** Bottom sheet on every screen size; capped width and centered on wide screens. */
const BottomSheet: FunctionComponent<Props> = ({
  open,
  onClose,
  title,
  children,
}) => {
  const [offset, setOffset] = useState(0);
  const startY = useRef<number | null>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  const onPointerDown = (e: React.PointerEvent) => {
    startY.current = e.clientY;
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const onPointerMove = (e: React.PointerEvent) => {
    if (startY.current === null) return;
    setOffset(Math.max(0, e.clientY - startY.current));
  };
  const onPointerUp = () => {
    if (offset > CLOSE_DISTANCE) onClose();
    startY.current = null;
    setOffset(0);
  };

  return (
    <dialog
      className={`modal modal-bottom backdrop-blur-md duration-[350ms] ${open ? "modal-open" : ""}`}
      aria-label={title}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div
        className="sheet relative w-full max-w-2xl justify-self-center"
        style={{
          transform: open ? `translateY(${offset}px)` : "translateY(100%)",
          transition:
            startY.current === null
              ? "transform 0.35s cubic-bezier(0.32, 0.72, 0, 1)"
              : "none",
        }}
      >
        <button
          type="button"
          aria-label="Close"
          onClick={onClose}
          className="btn btn-circle btn-sm absolute -top-12 right-4 shadow-lg"
        >
          ✕
        </button>
        <div className="modal-box w-full max-w-none max-h-[88vh] p-0 rounded-b-none rounded-t-[2rem] flex flex-col">
          <div
            className="flex shrink-0 justify-center pt-3 pb-2 touch-none cursor-grab active:cursor-grabbing"
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            onPointerCancel={onPointerUp}
          >
            <span className="h-1 w-9 rounded-full bg-base-content/25" />
          </div>
          <div className="overflow-y-auto overscroll-contain">{children}</div>
        </div>
      </div>
    </dialog>
  );
};

export default BottomSheet;
