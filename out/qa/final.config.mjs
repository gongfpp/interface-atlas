import base from '../../playwright.approved-atlas.config.mjs';
export default {...base, testDir:'../../tests', use:{...base.use,baseURL:'http://127.0.0.1:4342'},webServer:{...base.webServer,command:'npm run preview -- --outDir out/cloudflare-final --host 127.0.0.1 --port 4342 --ignore-lock',url:'http://127.0.0.1:4342'}};
