import { useId, useRef } from "react";
import { LuCalendarX, LuX } from "react-icons/lu";
import Button from "../../components/ui/button/Button";
import type { Trip } from "../../services/trips";

interface CancelStayDialogProps {
  trip: Trip;
  dates: string;
  onConfirm: (reference: string) => void;
}

export default function CancelStayDialog({ trip, dates, onConfirm }: CancelStayDialogProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const descriptionId = useId();

  function close() {
    dialog.current?.close();
  }

  function confirm() {
    close();
    onConfirm(trip.reference);
  }

  return (
    <>
      <button
        type="button"
        aria-haspopup="dialog"
        className="justify-self-start text-sm underline"
        onClick={() => dialog.current?.showModal()}
      >
        Cancel stay
      </button>
      <dialog
        ref={dialog}
        aria-labelledby={titleId}
        aria-describedby={descriptionId}
        className="m-auto w-[calc(100%-2rem)] max-w-md rounded-2xl bg-card p-0 text-navy-900 shadow-xl backdrop:bg-navy-900/50"
        onClick={(event) => {
          if (event.target === event.currentTarget) close();
        }}
      >
        <div className="relative grid gap-5 p-6 sm:p-8">
          <div className="grid size-12 place-items-center rounded-full bg-brand-100">
            <LuCalendarX size={24} aria-hidden="true" />
          </div>
          <div className="grid gap-2">
            <h2 id={titleId} className="font-heading text-2xl font-bold">Cancel your stay?</h2>
            <div id={descriptionId} className="grid gap-4 text-text-muted">
              <p>This will move your booking to Cancelled stays. You can’t undo this action.</p>
              <div className="grid gap-1 rounded-xl bg-surface p-4">
                <strong className="wrap-anywhere font-heading text-navy-900">{trip.propertyName}</strong>
                <span className="text-sm">{dates}</span>
                <span className="text-xs">{trip.reference}</span>
              </div>
            </div>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <Button className="rounded-xl! px-4!" onClick={close}>Keep booking</Button>
            <Button variant="outline" className="rounded-xl! border-border! px-4! text-red-700! hover:bg-red-50!" onClick={confirm}>
              Cancel stay
            </Button>
          </div>
          <button type="button" aria-label="Close dialog" onClick={close}
            className="absolute top-4 right-4 grid size-11 place-items-center rounded-full hover:bg-surface">
            <LuX size={20} aria-hidden="true" />
          </button>
        </div>
      </dialog>
    </>
  );
}
