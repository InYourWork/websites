import React from "react";

export default function GalleryCanvas({
  canvasRef,
  galleryRef,
}: {
  canvasRef: React.Ref<HTMLCanvasElement>;
  galleryRef: React.Ref<HTMLElement>;
}) {
  return (
    <main id="gallery" ref={galleryRef}>
      <canvas id="gl" ref={canvasRef} />
      <div id="veil" />
    </main>
  );
}
