"use client";

import { CircleCheck, X } from "lucide-react";
import { useRef, useState, type MouseEvent } from "react";
import type { Experience } from "../types";

interface BookingDialogProps {
  experience: Experience;
}

// Reserva simulada: no se envía nada, solo se muestra una confirmación.
export default function BookingDialog({ experience }: BookingDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [isConfirmed, setIsConfirmed] = useState(false);

  function openDialog() {
    setIsConfirmed(false);
    dialogRef.current?.showModal();
  }

  function closeDialog() {
    dialogRef.current?.close();
  }

  // Un clic en el fondo (fuera del contenido) cierra el modal.
  function handleBackdropClick(event: MouseEvent<HTMLDialogElement>) {
    if (event.target === event.currentTarget) {
      closeDialog();
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={openDialog}
        className="h-11 rounded-lg bg-slate-900 px-5 text-sm font-semibold text-white transition-colors hover:bg-slate-700 focus:outline-none focus:ring-2 focus:ring-slate-900 focus:ring-offset-2"
      >
        Reservar experiencia
      </button>

      <dialog
        ref={dialogRef}
        onClick={handleBackdropClick}
        aria-labelledby="booking-dialog-title"
        className="m-auto w-[calc(100%-2rem)] max-w-md rounded-lg bg-white p-0 text-slate-900 shadow-xl backdrop:bg-slate-900/60"
      >
        <div className="relative p-6">
          <button
            type="button"
            onClick={closeDialog}
            aria-label="Cerrar"
            className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-900"
          >
            <X aria-hidden="true" className="h-5 w-5" />
          </button>

          {isConfirmed ? (
            <div className="text-center">
              <CircleCheck
                aria-hidden="true"
                className="mx-auto h-12 w-12 text-emerald-600"
              />
              <h2
                id="booking-dialog-title"
                className="mt-4 text-xl font-bold text-slate-900"
              >
                ¡Reserva confirmada!
              </h2>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                Has reservado <strong>{experience.name}</strong>. Esta es una
                reserva simulada: no se ha realizado ningún cargo.
              </p>
              <button
                type="button"
                onClick={closeDialog}
                className="mt-6 h-10 w-full rounded-lg bg-slate-900 px-4 text-sm font-semibold text-white transition-colors hover:bg-slate-700 focus:outline-none focus:ring-2 focus:ring-slate-900 focus:ring-offset-2"
              >
                Cerrar
              </button>
            </div>
          ) : (
            <div>
              <h2
                id="booking-dialog-title"
                className="pr-8 text-xl font-bold text-slate-900"
              >
                Confirmar reserva
              </h2>
              <dl className="mt-4 space-y-2 text-sm">
                <div className="flex justify-between gap-4">
                  <dt className="text-slate-500">Experiencia</dt>
                  <dd className="text-right font-medium">{experience.name}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-slate-500">Destino</dt>
                  <dd className="text-right font-medium">
                    {experience.destination.city}, {experience.destination.country}
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-slate-500">Precio</dt>
                  <dd className="text-right font-medium">
                    ${experience.price} / persona
                  </dd>
                </div>
              </dl>
              <div className="mt-6 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={closeDialog}
                  className="h-10 rounded-lg px-4 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-slate-900"
                >
                  Cancelar
                </button>
                <button
                  type="button"
                  onClick={() => setIsConfirmed(true)}
                  className="h-10 rounded-lg bg-slate-900 px-4 text-sm font-semibold text-white transition-colors hover:bg-slate-700 focus:outline-none focus:ring-2 focus:ring-slate-900 focus:ring-offset-2"
                >
                  Confirmar reserva
                </button>
              </div>
            </div>
          )}
        </div>
      </dialog>
    </>
  );
}
