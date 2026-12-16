// Ember & Wick product GLB models.
// The binaries are inlined as base64 data URLs (see models-bundle.js), so the
// production build contains NO separate .glb static files and needs no runtime
// CDN. three's GLTFLoader reads these data: URLs directly.
// Models are inlined as base64 data URLs; the build has no separate .glb files
// and no runtime CDN for the meshes.
export { MODEL_URLS } from './models-bundle.js';
