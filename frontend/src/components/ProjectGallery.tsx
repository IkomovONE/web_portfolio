"use client";

import Image from "next/image";
import { useRef } from "react";
import type { ProjectImage } from "@/data/portfolio";

// The images are rendered inside a closed dialog with eager loading, so they
// are already decoded when the button is pressed and the gallery opens without
// a wait.
export function ProjectGallery({ title, images }: { title: string; images: ProjectImage[] }) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  const close = () => dialogRef.current?.close();

  return (
    <>
      <button
        type="button"
        onClick={() => dialogRef.current?.showModal()}
        className="inline-flex w-fit items-center justify-center rounded-md bg-solid px-6 py-3 text-base font-medium text-on-solid transition-opacity hover:opacity-90 active:scale-[0.98]"
      >
        Pictures gallery
      </button>

      <dialog
        ref={dialogRef}
        aria-label={`${title} pictures`}
        onClick={(event) => {
          if (event.target === dialogRef.current) close();
        }}
        className="m-0 p-0 w-screen max-w-none h-dvh max-h-none bg-background text-foreground backdrop:bg-background open:flex open:flex-col"
      >
        <div className="flex items-center justify-between gap-6 border-b border-hairline px-6 py-4">
          <p className="font-display text-2xl tracking-tight">{title}</p>
          <button
            type="button"
            onClick={close}
            className="rounded-md border border-hairline px-4 py-2 text-sm font-medium hover:bg-tint transition-colors active:scale-[0.98]"
          >
            Close
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-8">
          <div className="max-w-6xl mx-auto grid gap-6 md:grid-cols-2">
            {images.map((image) => (
              <figure key={image.src}>
                <Image
                  src={image.src}
                  alt={image.alt}
                  width={image.width}
                  height={image.height}
                  loading="eager"
                  sizes="(min-width: 768px) 45vw, 100vw"
                  className="w-full h-auto rounded-sm"
                />
                <figcaption className="mt-2 text-sm text-muted">{image.alt}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </dialog>
    </>
  );
}
