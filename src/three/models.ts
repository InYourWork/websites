// GLB product models are vendored under src/assets/models and imported as URLs.
// Vite hashes them and emits paths that work from any sub-directory, so the
// build no longer needs any runtime CDN for the product meshes.
import vanilla from '../assets/models/vanilla.glb?url';
import fig from '../assets/models/fig.glb?url';
import reed from '../assets/models/reed.glb?url';
import votive from '../assets/models/votive.glb?url';
import tea from '../assets/models/tea.glb?url';

export const MODEL_URLS: Record<string, string> = { vanilla, fig, reed, votive, tea };
