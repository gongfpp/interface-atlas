import base from '../../playwright.atlas-webkit.config.mjs';
export default {...base,testDir:'../../tests',webServer:{...base.webServer,command:'npm run preview -- --outDir out/cloudflare-final --host 127.0.0.1 --port 4341 --ignore-lock'}};
