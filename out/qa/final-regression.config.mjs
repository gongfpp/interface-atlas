import base from './regression.config.mjs';
export default {...base,workers:3,testIgnore:['approved-atlas.spec.mjs','atlas-pages.spec.mjs','atlas-behaviors.spec.mjs','atlas-contrast.spec.mjs','atlas-touch.spec.mjs'],webServer:{...base.webServer,command:'npm run preview -- --outDir out/cloudflare-final --host 127.0.0.1 --port 4340 --ignore-lock'}};
