import {devices} from '@playwright/test';
import base from './final.config.mjs';
export default {...base,testMatch:'atlas-touch.spec.mjs',workers:2,use:{baseURL:'http://127.0.0.1:4343',serviceWorkers:'block'},projects:[{name:'chromium-touch',use:{...devices['Pixel 5']}},{name:'webkit-touch',use:{...devices['iPhone 13']}}],webServer:{...base.webServer,command:'npm run preview -- --outDir out/cloudflare-final --host 127.0.0.1 --port 4343 --ignore-lock',url:'http://127.0.0.1:4343'}};
