import { useEffect, useRef, useState } from 'react';
import { PRODUCTS } from '../../three/data';
import { MODEL_URLS } from '../../three/models';
import { t, prod } from '../../three/i18n';
import { useApp, useImageTick } from '../store';
import { createProductViewer, type ProductViewer } from '../../three/ProductViewer';
import { go } from '../../router';

// Product detail page — a real routed React component. The stage shows a live,
// draggable 3D model via the standalone ProductViewer (own three.js renderer,
// never the home hero, so the 3D scene is preserved with zero regression). Products
// without a GLB (e.g. the pillar) fall back to the captured photo. A 3D/Photo toggle
// lets either be shown when both exist.
export function ProductPage({ k }: { k: string }) {
  const { add } = useApp();
  const images = useImageTick();
  const [mode, setMode] = useState<'3d' | 'photo'>('3d');
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const viewerRef = useRef<ProductViewer | null>(null);

  const p = PRODUCTS[k as keyof typeof PRODUCTS];
  const ln = prod(k);
  const has3d = !!MODEL_URLS[k as keyof typeof MODEL_URLS];

  // Create the viewer once against the persistent canvas element.
  useEffect(() => {
    if (!canvasRef.current) return;
    const v = createProductViewer(canvasRef.current);
    viewerRef.current = v;
    return () => { v.dispose(); viewerRef.current = null; };
  }, []);

  // Load the active product; force the photo view for products with no GLB.
  useEffect(() => {
    if (has3d) viewerRef.current?.setProduct(k);
    setMode(has3d ? '3d' : 'photo');
  }, [k, has3d]);

  if (!p) {
    return (
      <div className="pd-inner">
        <button className="pd-back" onClick={() => go({ name: 'list' })}>{t('detail.back')}</button>
        <h2 className="pd-name">{t('search.none')}</h2>
      </div>
    );
  }

  const showPhoto = mode === 'photo' || !has3d;
  const show3d = has3d && mode === '3d';

  return (
    <div className="pd-inner">
      <button className="pd-back" onClick={() => go({ name: 'list' })}>{t('detail.back')}</button>
      <div className="pd-body">
        <div className="pd-stage">
          <canvas
            ref={canvasRef}
            className="pd-3d"
            style={{ opacity: show3d ? 1 : 0, pointerEvents: show3d ? 'auto' : 'none' }}
          />
          {images[k] ? (
            <img
              className="pd-photo"
              src={images[k]}
              alt={ln.name}
              style={{ opacity: showPhoto ? 1 : 0 }}
            />
          ) : null}
          {has3d && images[k] ? (
            <div className="pd-toggle">
              <button className={'pd-toggle-btn' + (show3d ? ' active' : '')} onClick={() => setMode('3d')}>{t('detail.view3d')}</button>
              <button className={'pd-toggle-btn' + (showPhoto ? ' active' : '')} onClick={() => setMode('photo')}>{t('detail.viewphoto')}</button>
            </div>
          ) : null}
        </div>
        <div>
          <div className="pd-eyebrow">{ln.series}</div>
          <h2 className="pd-name">{ln.name}</h2>
          <div className="pd-price">{p.price}</div>
          <p className="pd-desc">{ln.desc}</p>
          <ul className="pd-meta">
            <li><span>{t('detail.format')}</span><span>{ln.format}</span></li>
            <li><span>{t('detail.burn')}</span><span>{ln.burn}</span></li>
            <li><span>{t('detail.wax')}</span><span>{ln.wax}</span></li>
            <li><span>{t('detail.notes')}</span><span>{ln.notes}</span></li>
          </ul>
          <button className="pd-add" onClick={() => add(k)}>{t('detail.add')}</button>
          <div style={{ marginTop: 12 }}>
            <button className="pd-add" style={{ background: '#9a7b3f' }}
              onClick={() => { add(k); go({ name: 'checkout' }); }}>{t('cart.checkout')}</button>
          </div>
        </div>
      </div>
    </div>
  );
}
