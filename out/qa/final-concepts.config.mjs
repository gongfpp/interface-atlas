import base from './final-regression.config.mjs';
export default {...base,workers:1,use:{...base.use,baseURL:'http://127.0.0.1:4343'},webServer:{...base.webServer,command:'npm run preview -- --outDir out/cloudflare-final --host 127.0.0.1 --port 4343 --ignore-lock',url:'http://127.0.0.1:4343'}};
