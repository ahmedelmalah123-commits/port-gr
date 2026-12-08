"use client";

import Image from "next/image";
import { useRef } from "react";

type LightboxImageProps = {
  src: string;
  alt: string;
  label: string;
  className?: string;
  width?: number;
  height?: number;
};

export function LightboxImage({
  src,
  alt,
  label,
  className = "",
  width = 1200,
  height = 1200,
}: LightboxImageProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  return (
    <>
      <button
        className={("image-trigger " + className).trim()}
        type="button"
        aria-label={label + ": " + alt}
        onClick={() => dialogRef.current?.showModal()}
      >
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          unoptimized
          className="trigger-image"
          sizes="(max-width: 760px) 92vw, 48vw"
        />
        <span className="image-trigger-label">{label} <span aria-hidden="true">↗</span></span>
      </button>
      <dialog
        className="image-lightbox"
        ref={dialogRef}
        aria-label={label}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialogRef.current?.close();
        }}
      >
        <button
          className="lightbox-close"
          type="button"
          aria-label="Close image"
          onClick={() => dialogRef.current?.close()}
        >
          ×
        </button>
        <div className="lightbox-image-wrap">
          {/* Source artwork is shown at its original resolution and aspect ratio. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={src} alt={alt} />
        </div>
        <p className="lightbox-caption">{alt}</p>
      </dialog>
    </>
  );
}
