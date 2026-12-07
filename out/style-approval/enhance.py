from pathlib import Path
import json,re,html,zipfile
O=Path(__file__).resolve().parent
items=json.loads((O/'manifest.json').read_text())
def heading(en,zh,sub):return f'<div class="heading"><p class="eyebrow">INTERFACE ATLAS</p><h1>{en}</h1><h2>{zh}</h2><p class="intro">{sub}</p><a class="cta" href="#lab">开始探索 ↗</a></div>'
new={
'minimalism':('Less,<br>but better.','留白，是内容的一部分。','<div class="quiet-line"><span>01</span><div></div><span>留白研究 / SPACE</span></div>'),
'swiss-style':('Ordnung.<br>秩序。','让信息自己说明层级。','<div class="swiss-number">02<span>TYPE / GRID / SYSTEM</span></div>'),
'editorial':('The Interface<br><em>Review.</em>','关于界面的一本慢杂志。','<div class="editorial-cover"><span>本期专题 / ISSUE 03</span><strong>Aa</strong><i>Words shape<br>the way we see.</i></div>'),
'glassmorphism':('A window<br>into light.','透过表面，看见信息之间的距离。','<div class="glass-scene"><div class="glass-orb"></div><div class="glass-card"><small>MATERIAL STUDY</small><strong>透光 / 01</strong><p>文字留在清晰的平面上。</p></div></div>'),
'bento-grid':('A place for<br>every idea.','大小不同，各得其所。','<div class="bento-tiles"><a href="#lab" class="tile-main">01<br><strong>组件</strong> ↗</a><a href="#principles">Aa<br>字体</a><a href="#prompt">⌘<br>提示词</a></div>'),
'neumorphism':('Almost<br>tangible.','从同一个表面，浮现出操作。','<div class="soft-deck"><div class="soft-dial"><span>72</span></div><p>LIGHT / SURFACE</p><div class="soft-track"></div></div>'),
'skeuomorphism':('The material<br>archive.','把熟悉的手感，留在数字世界。','<div class="physical"><div class="meter"><span>LEVEL</span><i></i><small>0 · 20 · 40 · 60 · 80</small></div><div class="physical-switch">●</div><span>STUDIO / A–07</span></div>'),
'flat-design':('Simply<br>useful.','用清楚的层级，让每一步都简单。','<div class="flat-map"><span>1 选择</span><b>↓</b><span>2 调整</span><b>↓</b><span>3 完成</span></div>'),
'retro-futurism':('TOMORROW<br>/ 1984','把未来，调到喜欢的频率。','<div class="synth"><div class="synth-sun"></div><div class="synth-grid"></div><div class="synth-label">ATLAS / SYNTH STATION</div></div>'),
'aurora':('Light.<br>Without edges.','色彩没有边界，内容始终清楚。','<div class="aurora-field"><span>绿 / 青 / 紫</span></div>'),
'corporate-memphis':('Better,<br>together.','让每一个想法都参与进来。','<svg class="people" viewBox="0 0 460 340" role="img" aria-label="协作拼合图形"><path d="M65 270L140 124L207 270" fill="#7161bd"/><circle cx="140" cy="84" r="29" fill="#e3a259"/><path d="M258 271L291 118L359 271" fill="#dc6c4a"/><circle cx="300" cy="81" r="26" fill="#7961ad"/><path d="M140 151L220 194L295 149" fill="none" stroke="#e3a259" stroke-width="23" stroke-linecap="round"/><rect x="202" y="191" width="70" height="70" fill="#b6cba0"/></svg>'),
'liquid-glass':('Light,<br>bent.','清澈的边缘，折射另一种层次。','<div class="optic"><div class="optic-lines"></div><div class="lens"></div><span>OPTICAL STUDY / 23</span></div>')}
# 每种风格的命名、组件动作与可操作的局部演示。
config={
'minimalism':('阅读节奏','留白比例','--space',24,80,48,'留一段空白','space','淡入 240ms；细线下划线提示链接。'),
'swiss-style':('网格校样','列间距','--gridgap',8,48,24,'显示网格','grid','80ms 实色切换，不使用弹性动效。'),
'editorial':('编辑台','正文栏宽','--column',240,560,420,'切换夜读','night','翻页式展开 300ms；衬线标题与细分隔线。'),
'glassmorphism':('透光实验','模糊半径','--blur',0,24,12,'切换背景','backdrop','面板浮起 220ms，透光层与正文分离。'),
'bento-grid':('模块工作台','模块间距','--gridgap',8,36,16,'展开主模块','expand','网格重排 260ms；焦点模块扩展。'),
'neumorphism':('表面控制台','凹凸深度','--depth',2,18,8,'按下开关','pressed','内外阴影转换 170ms，按压不跳动。'),
'skeuomorphism':('仪表台','指针角度','--angle',-45,45,10,'拨动开关','power','机械指针 180ms；开关下沉与指示灯。'),
'brutalism':('索引 / 组件','字面密度','--weight',400,900,800,'反转黑白','invert','零补间直接切换；下划线链接与直角框。'),
'neobrutalism':('灵感公告板','硬阴影距离','--depth',0,12,6,'贴上标记','stamp','100ms 下压，按钮抵住硬阴影。'),
'retro-web':('文件管理器','窗口宽度','--window',60,100,90,'收起窗口','collapse','窗口无渐变缩放，点击即最小化。'),
'flat-design':('操作流程','步骤进度','--progress',0,100,50,'下一步','step','150ms 实色反馈；状态文字同步变化。'),
'bauhaus':('构成练习','构图角度','--angle',-45,45,0,'换个构图','compose','几何形状旋转 240ms，文字保持静止。'),
'y2k':('未来加载中','金属色相','--hue',0,180,0,'加载未来','load','420ms 进度填充，金属按钮轻亮。'),
'cyberpunk':('信号终端','扫描位置','--scan',0,100,40,'发送信号','scan','160ms 扫描闪现；切角仅用于主操作。'),
'memphis':('图形样本柜','图案尺度','--pattern',16,70,34,'换个节奏','shuffle','180ms 平移，局部图案切换。'),
'retro-futurism':('合成器工作台','落日色相','--hue',0,100,0,'启动序列','sequence','步进灯以 600ms 节奏运行，可停止，无音频。'),
'claymorphism':('触感工作台','软球尺寸','--ball',65,140,110,'轻轻捏一下','squish','100ms 压缩，320ms 柔和回弹。'),
'aurora':('光谱调色台','光带色相','--hue',0,180,0,'开启流动','flow','12s 慢速光带，操作反馈 200ms。'),
'organic':('标本观察台','叶片倾角','--angle',-20,20,0,'翻看标本','leaf','280ms 轻转，不让文字随装饰摆动。'),
'art-deco':('比例研究室','线框间隔','--frame',8,28,15,'点亮轮廓','gold','金色细线 280ms 显现，对称面板淡入。'),
'corporate-memphis':('协作便笺','图形间距','--space',0,40,12,'完成一项','task','清晰勾选反馈 180ms，人物轻移。'),
'hand-drawn':('草稿本','笔触粗细','--stroke',1,7,3,'画一笔','draw','320ms 描线；纸张弹层轻转进入。'),
'liquid-glass':('光学工作台','透镜尺寸','--lens',120,280,200,'切换棱镜','prism','220ms 光泽转换；透镜局部折射近似。'),
'pixel-art':('像素编辑器','网格线强度','--gridalpha',10,100,40,'反选像素','pixels','整数像素移动；不使用平滑补间。'),
'vaporwave':('夜间窗口','落日色相','--hue',0,90,0,'切换暮色','dusk','320ms 色彩淡变，独立控制氛围动效。')}
base=(O/'pages/organic.html').read_text()
for item in items:
 slug=item['slug'];name=item['name'];path=O/item['page']
 if slug in new:
  en,sub,art=new[slug];p=base.replace('有机自然',name).replace('class="organic"',f'class="{slug}"').replace('有机自然',name)
  p=re.sub(r'<section class="hero">.*?</section>',lambda m:'<section class="hero">'+heading(en,name,sub)+art+'</section>',p,count=1,flags=re.S)
  p=re.sub(r'<details class="reference">.*?</details>','',p,flags=re.S)
 else:p=path.read_text()
 c=config[slug];lab,label,prop,lo,hi,value,action,key,motion=c
 p=p.replace('风格，点到为止。',lab).replace('把风格放进真实操作。',lab).replace('试着做一个项目',{'editorial':'写下你的专栏','retro-web':'新建文档.txt','cyberpunk':'创建任务 / NEW JOB','pixel-art':'新建存档','organic':'记录一枚灵感','hand-drawn':'给草稿起个名字'}.get(slug,'给这个想法起个名字'))
 p=p.replace('探索组件',action).replace('开始探索',action)
 p=re.sub(r'<div class="principles"', '<div class="principles"',p)
 p=re.sub(r'<section class="principles".*?</section>',lambda m:f'<section class="principles" id="principles"><div><p class="eyebrow">{name} / 视觉与行为</p><h2>{lab}</h2></div><div><p>{new[slug][1] if slug in new else re.search(r"<p>(.*?)</p>",m.group(0)).group(1)}</p><p class="motion-note">{motion}</p></div></section>',p,count=1,flags=re.S)
 experiment=f'<div class="experiment"><label for="tune">{label} <output id="tune-value">{value}</output></label><input id="tune" type="range" min="{lo}" max="{hi}" value="{value}" data-prop="{prop}"><button id="experiment-action" data-action="{key}" aria-pressed="false">{action}</button><p id="experiment-status" role="status">拖动滑杆，观察上方样本变化。</p></div>'
 p=p.replace('<div class="lab-grid">',experiment+'<div class="lab-grid">')
 p=p.replace('打开示例',{'retro-web':'打开文件…','pixel-art':'进入关卡','cyberpunk':'ACCESS ↗','art-deco':'开启展签','hand-drawn':'展开便笺','skeuomorphism':'打开控制盖'}.get(slug,'查看组件详情'))
 p=p.replace('从这里开始。',{'editorial':'下一页，由你写。','organic':'带走一颗种子。','cyberpunk':'EXPORT / 导出','retro-web':'另存为灵感.txt','pixel-art':'SAVE / 保存灵感'}.get(slug,'把灵感带走。'))
 p=re.sub(r'<small id="sample-title">.*?</small>',f'<small id="sample-title">{name} · 字形样本</small>',p)
 p=re.sub(r'<select id="variant">.*?</select>',f'<select id="variant"><option>{name} · 默认</option><option>{name} · 强调可读性</option></select>',p)
 p=re.sub(r'<p class="review-note">.*?</p>','<p class="review-note">第二轮独立审批稿 · 所有演示均在本地运行，尚未接入正式站点。</p>',p)
 i=items.index(item);prev=items[(i-1)%25];nex=items[(i+1)%25]
 p=re.sub(r'<footer class="footer">.*?</footer>',f'<footer class="footer"><a href="{prev["slug"]}.html">← {prev["name"]}</a><a href="../index.html#styles">{i+1:02} / 25</a><a href="{nex["slug"]}.html">{nex["name"]} →</a></footer>',p,flags=re.S)
 p=re.sub(r'(<dialog.*?</header>).*?(</dialog>)',lambda m:m[1]+f'<p>{lab}：{new[slug][1] if slug in new else name+"的组件与操作样本。"}</p><p>{motion}</p><p>按 Esc、关闭按钮或浏览器后退返回。</p>'+m[2],p,flags=re.S)
 p=p.replace('</head>','<link rel="stylesheet" href="../assets/distinct.css"></head>')
 p=p.replace('</body>','<script src="../assets/distinct.js"></script></body>')
 p=re.sub(r'<body class="([^"]+)"',lambda m:f'<body class="{m[1]}" style="{prop}:{value}"',p)
 # 不复用原页面的提示词内容。
 prompt=f'设计一个{name}界面。以{lab}为组织方式。{motion}保留明显的首页与返回全部风格入口。'
 p=re.sub(r'<textarea id="prompt-text".*?</textarea>',f'<textarea id="prompt-text" data-base="{html.escape(prompt,quote=True)}">{prompt}</textarea>',p,flags=re.S)
 path.write_text(p);item['mode']='第二轮 · 差异化提案'
(O/'manifest.json').write_text(json.dumps(items,ensure_ascii=False,indent=2))
p=(O/'index.html').read_text();p=re.sub(r'href="review.html\?style=([^"]+)"',r'href="pages/\1.html"',p)
p=p.replace('13 种新版 HTML 提案，12 种保留现有方向。点开后可切换桌面与手机宽度，记录意见并导出审批单。','25 种风格全部更新：独立构图、专属组件与可操作的局部实验。直接打开页面，缩放浏览器即可查看响应式布局。')
p=p.replace('保留页为静态视觉快照；新稿的部分控件可操作。','每页均有滑杆、风格专属动作与示例弹层。')
p=p.replace('新版提案','第二轮提案').replace('保留方向','第二轮提案').replace('保留现有初版方向，供本轮对照查看。','重做页面构图与组件语言，加入风格专属交互。')
(O/'index.html').write_text(p)
(O/'review.html').write_text('<!doctype html><meta charset="utf-8"><meta http-equiv="refresh" content="0;url=index.html"><a href="index.html">打开新版审批目录</a>')
(O/'README.txt').write_text('第二轮审批稿：25 种风格全部更新。双击 index.html，直接打开页面，无内嵌框架。\n每页均有滑杆实验、独立动作、组件弹层与前后导航。缩放浏览器查看响应式。\n滑杆与动作仅演示本地视觉变化。尚未接入正式站点。浏览器视觉验收受当前环境限制，待用户审阅。\n生成顺序：python3 build.py，然后 python3 enhance.py。\n')
print('Updated all 25 pages.')
