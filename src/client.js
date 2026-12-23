const React = require('react');
const h = React.createElement;
const CATEGORIES = {'buttons':'按钮','toggles-pickers':'开关与选择','inputs-search':'输入与搜索','menus-tabs':'菜单与标签页','cards-content':'内容卡片','sign-in-sign-up':'登录与注册','alerts-feedback':'提示与反馈','loading-progress':'加载与进度','empty-error-states':'空状态与错误','widgets-charts':'小组件与图表','layout-schedule-design':'布局与日程','document-data-editing':'文档与数据编辑','analytics-data':'数据分析','workflow-systems':'工作流系统','sections-content':'内容区块','data-motion':'数据动效','commerce-pricing':'电商与定价','text-motion':'文字动效','social-proof':'社会证明','navigation':'导航','forms-input':'表单输入','hero-backgrounds':'首屏与背景','app-screens':'应用界面','scroll-motion':'滚动动效','cursor-hover':'光标与悬停','site-builder-tools':'建站工具','promos-rewards':'促销与奖励'};
const QUICK = ['按钮', '输入', '菜单', '加载', '卡片', '图表'];

const STYLE = `
.lux{--lux-surface:var(--dsw-alias-bg-layer-1,#fff);--lux-surface-2:var(--dsw-alias-bg-layer-2,#F5F3EF);--lux-surface-3:var(--dsw-alias-interactive-bg-hover,#EAE7E1);--lux-ink:var(--dsw-alias-label-primary,#16151B);--lux-ink-2:var(--dsw-alias-label-secondary,#57535F);--lux-ink-3:var(--dsw-alias-label-tertiary,#8E8A97);--lux-line:var(--dsw-alias-border-l1,rgba(22,21,27,.09));--lux-line-2:var(--dsw-alias-border-l3,rgba(22,21,27,.14));--lux-accent:#6A57F2;--lux-accent-soft:rgba(106,87,242,.12);--lux-mint:#119C72;--lux-danger:#D93A55;--lux-ease:cubic-bezier(.2,.8,.2,1);--lux-spring:cubic-bezier(.34,1.45,.64,1);position:relative;height:100vh;height:100dvh;max-height:100%;min-height:0;box-sizing:border-box;overflow:hidden;display:flex;flex-direction:column;padding:20px 24px 24px;color:var(--lux-ink);background:var(--dsw-alias-bg-base,#fff);font:14px/1.5 system-ui,-apple-system,"Segoe UI","PingFang SC","Microsoft YaHei",sans-serif}
.lux *{box-sizing:border-box}
.lux button{font-family:inherit}
.lux h1,.lux h2,.lux p{margin:0}
.lux .lux-head{flex:0 0 auto;display:flex;align-items:flex-end;justify-content:space-between;gap:14px 18px;flex-wrap:wrap;padding-bottom:14px;border-bottom:1px solid var(--lux-line);margin-bottom:12px;position:relative;z-index:20}
.lux .lux-brand{display:flex;align-items:center;gap:11px;min-width:0}
.lux .lux-mark{flex:none;width:38px;height:38px;border-radius:12px;display:grid;place-items:center;color:#fff;font-size:18px;line-height:1;background:linear-gradient(135deg,var(--lux-accent),#3CA7F5);box-shadow:0 10px 22px -12px var(--lux-accent)}
.lux h1{font-size:23px;line-height:1.15;letter-spacing:-.03em;font-weight:760;margin:0 0 3px;color:var(--lux-ink)}
.lux .lux-sub{margin:0;font-size:12.5px;color:var(--lux-ink-2);line-height:1.45}
.lux .lux-tools{display:flex;align-items:center;justify-content:flex-end;gap:9px;flex:1 1 300px;min-width:0}
.lux .lux-search{position:relative;flex:0 1 260px;max-width:260px;min-width:0;transition:max-width .45s var(--lux-ease),flex-basis .45s var(--lux-ease)}
.lux .lux-search.is-open{max-width:460px;flex-basis:460px}
.lux .lux-search-bar{position:relative;display:flex;align-items:center;height:40px;border-radius:14px;background:var(--lux-surface);box-shadow:0 0 0 1px var(--lux-line-2),0 10px 24px -20px rgba(22,21,27,.35);transition:box-shadow .3s var(--lux-ease)}
.lux .lux-search.is-open .lux-search-bar{box-shadow:0 0 0 2px var(--lux-accent),0 0 0 5px var(--lux-accent-soft),0 14px 28px -20px rgba(22,21,27,.35)}
.lux .lux-search-ico{flex:none;width:34px;height:40px;border:0;background:none;color:var(--lux-ink-3);display:grid;place-items:center;padding:0;cursor:pointer}
.lux .lux-search-ico:hover{color:var(--lux-accent)}
.lux .lux-search-ico svg{width:17px;height:17px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round}
.lux .lux-search input{flex:1;min-width:0;height:100%;border:0;outline:0;background:transparent;color:var(--lux-ink);font:inherit;font-size:13.5px;padding:0 8px 0 0}
.lux .lux-search input::placeholder{color:var(--lux-ink-3)}
.lux .lux-search-clear{flex:none;width:30px;height:30px;margin-right:5px;border:0;border-radius:9px;background:transparent;color:var(--lux-ink-3);display:grid;place-items:center;padding:0;cursor:pointer}
.lux .lux-search-clear:hover{background:var(--lux-surface-2);color:var(--lux-ink)}
.lux .lux-search-clear svg{width:13px;height:13px;fill:none;stroke:currentColor;stroke-width:2.2;stroke-linecap:round}
.lux .lux-search-pop{position:absolute;left:0;top:calc(100% + 8px);z-index:30;width:min(420px,calc(100vw - 48px));padding:12px;border-radius:18px;background:var(--lux-surface);box-shadow:0 0 0 1px var(--lux-line-2),0 28px 54px -26px rgba(22,21,27,.45);animation:lux-pop .28s var(--lux-ease)}
@keyframes lux-pop{from{opacity:0;transform:translateY(-6px) scaleY(.96)}to{opacity:1;transform:none}}
.lux .lux-pop-label{font-size:11px;font-weight:700;letter-spacing:.06em;color:var(--lux-ink-3);margin:0 4px 7px;text-transform:uppercase}
.lux .lux-pop-label+.lux-pop-label,.lux .lux-chips+.lux-pop-label{margin-top:2px}
.lux .lux-chips{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:11px}
.lux .lux-chip{height:30px;padding:0 10px;border:0;border-radius:9px;background:var(--lux-surface-2);color:var(--lux-ink-2);font:inherit;font-size:12px;cursor:pointer;transition:background .2s,color .2s}
.lux .lux-chip:hover{background:var(--lux-accent-soft);color:var(--lux-accent)}
.lux .lux-sug{display:flex;align-items:center;gap:9px;width:100%;min-height:38px;padding:6px 9px;border:0;border-radius:10px;background:transparent;color:var(--lux-ink);font:inherit;font-size:13px;text-align:left;cursor:pointer}
.lux .lux-sug:hover,.lux .lux-sug.is-act{background:var(--lux-surface-2)}
.lux .lux-sug-id{flex:none;font:600 10.5px/1 ui-monospace,SFMono-Regular,Menlo,monospace;color:var(--lux-accent);background:var(--lux-accent-soft);padding:4px 5px;border-radius:6px}
.lux .lux-sug-title{min-width:0;flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.lux .lux-sug-hint{flex:none;color:var(--lux-ink-3);font-size:11.5px}
.lux .lux-sug mark{background:var(--lux-accent-soft);color:var(--lux-accent);border-radius:4px;padding:0 1px}
.lux .lux-search-empty{padding:10px 6px 4px;color:var(--lux-ink-2);font-size:13px}
.lux .lux-cat{position:relative;flex:0 0 auto}
.lux .lux-cat-btn{display:flex;align-items:center;gap:8px;height:40px;min-width:132px;max-width:180px;padding:0 12px 0 14px;border:0;border-radius:14px;background:var(--lux-surface-2);color:var(--lux-ink);font:inherit;font-size:13px;font-weight:600;cursor:pointer;box-shadow:inset 0 0 0 1px transparent;transition:box-shadow .25s var(--lux-ease),background .25s}
.lux .lux-cat-btn:hover{box-shadow:inset 0 0 0 1.5px var(--lux-line-2)}
.lux .lux-cat-btn:focus-visible,.lux .lux-cat-btn.is-open{outline:0;background:var(--lux-surface);box-shadow:inset 0 0 0 2px var(--lux-accent),0 0 0 5px var(--lux-accent-soft)}
.lux .lux-cat-val{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;text-align:left}
.lux .lux-cat-chev{flex:none;width:16px;height:16px;fill:none;stroke:var(--lux-ink-3);stroke-width:2.1;stroke-linecap:round;stroke-linejoin:round;transition:transform .45s var(--lux-spring)}
.lux .lux-cat-btn.is-open .lux-cat-chev{transform:rotate(180deg)}
.lux .lux-cat-pop{position:absolute;z-index:35;right:0;top:calc(100% + 8px);width:230px;max-height:296px;overflow-y:auto;margin:0;padding:6px;border-radius:18px;background:var(--lux-surface);box-shadow:0 0 0 1px var(--lux-line-2),0 28px 56px -24px rgba(22,21,27,.45);transform-origin:50% 0;animation:lux-pop .3s var(--lux-ease);scrollbar-width:thin}
.lux .lux-cat-hl{position:absolute;left:6px;right:6px;top:6px;height:38px;border-radius:11px;background:var(--lux-surface-2);transform:translateY(calc(var(--idx,0) * 38px));transition:transform .3s var(--lux-spring);pointer-events:none}
.lux .lux-cat-opt{position:relative;z-index:1;display:flex;align-items:center;justify-content:space-between;gap:8px;width:100%;height:38px;padding:0 10px 0 12px;border:0;border-radius:11px;background:transparent;color:var(--lux-ink-2);font:inherit;font-size:13px;text-align:left;cursor:pointer}
.lux .lux-cat-opt.is-act{color:var(--lux-ink)}
.lux .lux-cat-opt[aria-selected=true]{color:var(--lux-accent);font-weight:700}
.lux .lux-cat-opt-label{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.lux .lux-cat-check{flex:none;display:grid;place-items:center;width:16px;height:16px;color:var(--lux-accent)}
.lux .lux-cat-check svg{width:14px;height:14px;fill:none;stroke:currentColor;stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round}
.lux .lux-meta{flex:0 0 auto;display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;margin:0 0 10px;font-size:12.5px;color:var(--lux-ink-2)}
.lux .lux-count b{display:inline-block;min-width:24px;text-align:center;padding:1px 7px;margin:0 2px;border-radius:999px;background:var(--lux-accent-soft);color:var(--lux-accent);font-weight:750;font-variant-numeric:tabular-nums}
.lux .lux-kbd{display:inline-flex;align-items:center;gap:4px;color:var(--lux-ink-3);font-size:12px}
.lux kbd{font:600 10.5px/1 ui-monospace,SFMono-Regular,Menlo,monospace;padding:3px 5px;border-radius:5px;background:var(--lux-surface-2);box-shadow:inset 0 0 0 1px var(--lux-line-2);color:var(--lux-ink-2)}
.lux .lux-grid{display:grid;grid-template-columns:minmax(210px,1fr) minmax(300px,2.05fr);gap:18px;flex:1 1 0;min-height:0;overflow:hidden;margin-top:0}
.lux .lux-list{overflow-y:auto;overflow-x:hidden;min-height:0;min-width:0;padding:2px 12px 8px 0;border-right:1px solid var(--lux-line);scrollbar-width:thin;scrollbar-color:var(--lux-line-2) transparent}
.lux .lux-preview{overflow-y:auto;overflow-x:hidden;min-height:0;min-width:0;padding:2px 4px 16px 2px;scrollbar-width:thin;scrollbar-color:var(--lux-line-2) transparent}
.lux .lux-item{display:flex;align-items:center;gap:10px;width:100%;min-height:44px;margin:0 0 4px;padding:6px 10px;border:0;border-radius:12px;background:transparent;color:var(--lux-ink);font:inherit;text-align:left;cursor:pointer;transition:background .22s var(--lux-ease),box-shadow .22s var(--lux-ease),transform .32s var(--lux-spring)}
.lux .lux-item:hover{background:var(--lux-surface-2);transform:translateX(2px)}
.lux .lux-item[aria-pressed=true]{background:var(--lux-accent-soft);box-shadow:inset 3px 0 0 var(--lux-accent)}
.lux .lux-item[aria-pressed=true]:hover{background:var(--lux-accent-soft)}
.lux .lux-item:focus-visible{outline:2px solid var(--lux-accent);outline-offset:-2px}
.lux .lux-item-id{flex:none;display:grid;place-items:center;width:36px;height:30px;border-radius:9px;background:var(--lux-surface-2);color:var(--lux-ink-2);font:650 11px/1 ui-monospace,SFMono-Regular,Menlo,monospace;transition:background .25s var(--lux-ease),color .25s var(--lux-ease)}
.lux .lux-item[aria-pressed=true] .lux-item-id{background:var(--lux-accent);color:#fff}
.lux .lux-item-title{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:13.5px;font-weight:620;letter-spacing:-.01em}
.lux .lux-more{display:block;width:100%;margin:6px 0 0;padding:9px 12px;border:0;border-radius:11px;background:transparent;color:var(--lux-ink-3);font:inherit;font-size:12.5px;cursor:pointer}
.lux .lux-more:hover{background:var(--lux-surface-2);color:var(--lux-ink)}
.lux .lux-empty{padding:22px 12px;border-radius:14px;background:var(--lux-surface-2);color:var(--lux-ink-2);font-size:13px;text-align:center}
.lux .lux-empty button{display:block;margin:10px auto 0;height:32px;padding:0 12px;border:0;border-radius:9px;background:var(--lux-surface);color:var(--lux-accent);font:inherit;font-size:12.5px;font-weight:650;cursor:pointer;box-shadow:inset 0 0 0 1px var(--lux-line-2)}
.lux .lux-pv-top{display:flex;align-items:flex-start;justify-content:space-between;gap:14px;margin-bottom:12px}
.lux .lux-pv-copy{min-width:0}
.lux .lux-eyebrow{display:flex;align-items:center;gap:6px;margin-bottom:4px;font-size:11px;font-weight:750;letter-spacing:.08em;text-transform:uppercase;color:var(--lux-accent)}
.lux .lux-eyebrow::before{content:"";width:14px;height:2px;border-radius:2px;background:currentColor}
.lux h2{font-size:20px;line-height:1.25;letter-spacing:-.025em;margin:0 0 6px;color:var(--lux-ink);font-weight:750}
.lux .lux-summary{margin:0;color:var(--lux-ink-2);font-size:13.5px;line-height:1.62}
.lux .lux-copy{position:relative;flex:none;display:inline-flex;align-items:center;gap:7px;height:38px;padding:0 12px 0 10px;border:0;border-radius:11px;background:var(--lux-surface-2);color:var(--lux-ink-2);font:inherit;font-size:12.5px;font-weight:650;cursor:pointer;overflow:hidden;transition:background .3s var(--lux-ease),color .3s var(--lux-ease),transform .4s var(--lux-spring)}
.lux .lux-copy-ico{position:relative;width:18px;height:18px;flex:none}
.lux .lux-copy-ico svg{position:absolute;inset:0;width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round;transition:opacity .25s var(--lux-ease),transform .5s var(--lux-spring)}
.lux .lux-copy-ok{opacity:0;transform:scale(.4) rotate(-30deg)}
.lux .lux-copy-ok path{stroke-width:2.5;stroke-dasharray:22;stroke-dashoffset:22;transition:stroke-dashoffset .4s var(--lux-ease) .08s}
.lux .lux-copy:hover{background:var(--lux-surface-3);color:var(--lux-ink)}
.lux .lux-copy:active{transform:scale(.93)}
.lux .lux-copy:focus-visible{outline:2px solid var(--lux-accent);outline-offset:2px}
.lux .lux-copy.is-copied{background:var(--lux-mint);color:#fff}
.lux .lux-copy.is-copied .lux-copy-cp{opacity:0;transform:scale(.4) rotate(30deg)}
.lux .lux-copy.is-copied .lux-copy-ok{opacity:1;transform:none}
.lux .lux-copy.is-copied .lux-copy-ok path{stroke-dashoffset:0}
.lux .lux-copy.is-copied::after{content:"";position:absolute;inset:0;background:linear-gradient(100deg,transparent 20%,rgba(255,255,255,.45) 50%,transparent 80%);transform:translateX(-110%);animation:lux-sweep .7s var(--lux-ease);pointer-events:none}
@keyframes lux-sweep{to{transform:translateX(110%)}}
.lux .lux-tabbar{display:flex;align-items:center;justify-content:flex-start;gap:10px;margin-bottom:12px}
.lux .lux-seg{position:relative;display:inline-flex;padding:4px;border-radius:14px;background:var(--lux-surface-2);box-shadow:inset 0 0 0 1px var(--lux-line)}
.lux .lux-seg button{position:relative;z-index:1;width:84px;height:34px;padding:0;border:0;border-radius:10px;background:none;color:var(--lux-ink-3);font:inherit;font-size:13px;font-weight:650;cursor:pointer;transition:color .25s}
.lux .lux-seg button:hover{color:var(--lux-ink-2)}
.lux .lux-seg button[aria-selected=true]{color:var(--lux-ink)}
.lux .lux-seg button:focus-visible{outline:2px solid var(--lux-accent);outline-offset:-1px}
.lux .lux-seg-thumb{position:absolute;z-index:0;top:4px;bottom:4px;left:4px;width:calc(50% - 4px);border-radius:10px;background:var(--lux-surface);box-shadow:0 0 0 1px var(--lux-line),0 1px 2px rgba(22,21,27,.08),0 6px 14px -8px rgba(22,21,27,.25);transform:translateX(calc(var(--seg,0) * 100%));transition:transform .5s cubic-bezier(.3,1.25,.45,1)}
.lux .lux-warn{display:flex;align-items:flex-start;gap:8px;margin:0 0 10px;padding:8px 11px;border-radius:10px;background:color-mix(in srgb,var(--lux-accent) 7%,var(--lux-surface));box-shadow:inset 0 0 0 1px var(--lux-line);color:var(--lux-ink-2);font-size:12px;line-height:1.55}
.lux .lux-warn-dot{flex:none;width:6px;height:6px;margin-top:6px;border-radius:50%;background:var(--lux-accent)}
.lux iframe{display:block;width:100%;height:340px;border:0;border-radius:14px;background:#fff;box-shadow:0 0 0 1px var(--lux-line-2),0 18px 36px -28px rgba(22,21,27,.35)}
.lux .lux-source-head{display:flex;align-items:center;justify-content:space-between;margin:0 0 8px;color:var(--lux-ink-3);font-size:12px}
.lux textarea.lux-code{display:block;width:100%;min-height:360px;height:360px;resize:vertical;padding:14px 16px;border:0;border-radius:14px;background:var(--lux-surface-2);color:var(--lux-ink);font:12.5px/1.6 ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;box-shadow:inset 0 0 0 1px var(--lux-line-2);outline:0;white-space:pre;overflow:auto}
.lux textarea.lux-code:focus-visible{box-shadow:inset 0 0 0 2px var(--lux-accent)}
.lux .lux-toasts{position:absolute;right:24px;bottom:24px;z-index:60;display:flex;flex-direction:column;align-items:flex-end;gap:8px;pointer-events:none;max-width:min(360px,calc(100vw - 48px))}
.lux .lux-toast{pointer-events:auto;display:flex;align-items:center;gap:10px;padding:10px 10px 10px 12px;border-radius:18px;background:var(--lux-surface);box-shadow:0 0 0 1px var(--lux-line-2),0 20px 42px -22px rgba(22,21,27,.5);color:var(--lux-ink);font-size:12.5px;animation:lux-toast-in .4s var(--lux-spring)}
@keyframes lux-toast-in{from{opacity:0;transform:translateY(12px) scale(.94)}to{opacity:1;transform:none}}
.lux .lux-toast-ico{flex:none;width:24px;height:24px;border-radius:8px;display:grid;place-items:center;background:var(--lux-surface-2);color:var(--lux-ink-2)}
.lux .lux-toast.is-ok .lux-toast-ico{background:color-mix(in srgb,var(--lux-mint) 16%,transparent);color:var(--lux-mint)}
.lux .lux-toast.is-err .lux-toast-ico{background:color-mix(in srgb,var(--lux-danger) 14%,transparent);color:var(--lux-danger)}
.lux .lux-toast-ico svg{width:14px;height:14px;fill:none;stroke:currentColor;stroke-width:2.3;stroke-linecap:round;stroke-linejoin:round}
.lux .lux-toast-msg{line-height:1.4}
.lux .lux-toast-close{flex:none;width:26px;height:26px;padding:0;border:0;border-radius:8px;background:transparent;color:var(--lux-ink-3);display:grid;place-items:center;cursor:pointer}
.lux .lux-toast-close:hover{background:var(--lux-surface-2);color:var(--lux-ink)}
.lux .lux-toast-close svg{width:12px;height:12px;fill:none;stroke:currentColor;stroke-width:2.2;stroke-linecap:round}
@media (prefers-color-scheme:dark){.lux{--lux-accent:#A99BFF;--lux-accent-soft:rgba(169,155,255,.16);--lux-mint:#3FD3A4;--lux-danger:#FF7A90}}
@media (max-width:820px){.lux{padding:18px 18px 20px}.lux .lux-head{align-items:flex-start}.lux .lux-tools{flex-basis:100%;justify-content:flex-start}.lux .lux-search{flex:1 1 auto;max-width:none}.lux .lux-search.is-open{flex-basis:auto;max-width:none}.lux .lux-cat-btn{max-width:170px}}
@media (max-width:700px){.lux{padding:16px 16px 18px}.lux .lux-grid{grid-template-columns:1fr;grid-template-rows:minmax(0,1fr) minmax(0,1.65fr);gap:12px}.lux .lux-list{border-right:0;border-bottom:1px solid var(--lux-line);padding:0 0 8px}.lux .lux-preview{padding:0 0 4px}.lux .lux-search-pop{width:calc(100vw - 32px)}.lux .lux-cat-pop{width:min(230px,calc(100vw - 32px))}}
@media (max-width:480px){.lux .lux-copy span:last-child{display:none}.lux .lux-copy{padding:0 10px}.lux .lux-mark{width:34px;height:34px}.lux h1{font-size:20px}.lux .lux-search-pop{left:auto;right:0}}
@media (prefers-reduced-motion:reduce){.lux *{animation:none!important;transition:none!important;scroll-behavior:auto!important}}
`;

function Icon() { return h('span', {'aria-hidden': true}, '◈'); }
function SearchIcon() { return h('svg', {viewBox: '0 0 24 24', 'aria-hidden': true}, h('circle', {cx: 11, cy: 11, r: 7}), h('path', {d: 'M20 20l-4-4'})); }
function CloseIcon() { return h('svg', {viewBox: '0 0 24 24', 'aria-hidden': true}, h('path', {d: 'M6 6l12 12M18 6L6 18'})); }
function CopyIcon() { return h('svg', {className: 'lux-copy-cp', viewBox: '0 0 24 24', 'aria-hidden': true}, h('rect', {x: 8, y: 8, width: 12, height: 12, rx: 2}), h('path', {d: 'M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2'})); }
function CopyOkIcon() { return h('svg', {className: 'lux-copy-ok', viewBox: '0 0 24 24', 'aria-hidden': true}, h('path', {d: 'M5 12.5l4.5 4.5L19 7.5'})); }
function CheckMark() { return h('svg', {viewBox: '0 0 24 24', 'aria-hidden': true}, h('path', {d: 'M5 12.5l4.5 4.5L19 7.5'})); }
function highlight(text, query) {
 const q = query.trim();
 if (!q) return text;
 const lower = text.toLowerCase();
 const needle = q.toLowerCase();
 const out = [];
 let pos = 0;
 let key = 0;
 while (pos < text.length && needle.length) {
  const i = lower.indexOf(needle, pos);
  if (i < 0) { out.push(text.slice(pos)); break; }
  if (i > pos) out.push(text.slice(pos, i));
  out.push(h('mark', {key: key++}, text.slice(i, i + needle.length)));
  pos = i + needle.length;
  if (pos >= text.length) break;
 }
 return out.length ? out : text;
}
function preview(x) {
 const csp = `<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline' https: http:; img-src data: blob: https: http:; font-src data: https: http:; connect-src https: http:; media-src data: blob: https: http:; frame-src 'none'; object-src 'none'; form-action 'none'; base-uri 'none'">`;
 return '<!doctype html><html><head><meta charset="utf-8">'+csp+'<style>'+DATA.tokens+'</style></head><body class="ux">'+x.code+'</body></html>';
}
function Panel() {
 const [q, setQ] = React.useState('');
 const [cat, setCat] = React.useState('');
 const [id, setId] = React.useState('001');
 const [limit, setLimit] = React.useState(40);
 const [tab, setTab] = React.useState('preview');
 const [copied, setCopied] = React.useState(false);
 const [searchOpen, setSearchOpen] = React.useState(false);
 const [sugIndex, setSugIndex] = React.useState(0);
 const [recent, setRecent] = React.useState([]);
 const [catOpen, setCatOpen] = React.useState(false);
 const [catAct, setCatAct] = React.useState(0);
 const [toasts, setToasts] = React.useState([]);
 const copyTimer = React.useRef(null);
 const searchInput = React.useRef(null);
 const cats = [{value: '', label: '全部分类'}].concat([...new Set(DATA.rows.map(x => x.cat))].map(c => ({value: c, label: CATEGORIES[c] || c})));
 const catIndex = Math.max(0, cats.findIndex(c => c.value === cat));
 const activeCat = Math.max(0, Math.min(catAct, cats.length - 1));
 const needle = q.trim().toLowerCase();
 const rows = DATA.rows.filter(x => (!cat || x.cat === cat) && (!needle || JSON.stringify([x.id, x.title, x.category, x.tags, x.summary, x.zh]).toLowerCase().includes(needle)));
 const active = DATA.rows.find(x => x.id === id) || DATA.rows[0];
 const suggestions = needle ? rows.slice(0, 6) : [];
 const sugIdx = Math.max(0, Math.min(sugIndex, suggestions.length - 1));
 const addRecent = term => {
  const t = term.trim();
  if (!t) return;
  setRecent(list => [t].concat(list.filter(x => x !== t)).slice(0, 4));
 };
 const pushToast = (kind, text) => {
  const toastId = String(Date.now()) + '-' + Math.random().toString(36).slice(2, 7);
  setToasts(list => list.concat([{id: toastId, kind: kind, text: text}]).slice(-3));
  setTimeout(() => setToasts(list => list.filter(x => x.id !== toastId)), 2800);
 };
 const copy = async () => {
  if (!active) return;
  let ok = false;
  try { await navigator.clipboard.writeText(active.code); ok = true; } catch (e) { ok = false; }
  if (ok) {
   setCopied(true);
   if (copyTimer.current) clearTimeout(copyTimer.current);
   copyTimer.current = setTimeout(() => setCopied(false), 1500);
   pushToast('ok', '已复制源码：' + (active.zh?.title || active.title));
  } else {
   pushToast('err', '复制失败，请在源码框内手动复制');
  }
 };
 const selectRow = x => { setId(x.id); setTab('preview'); };
 const moveBy = delta => {
  if (!rows.length) return;
  const cur = rows.findIndex(x => x.id === id);
  let next = cur < 0 ? (delta > 0 ? 0 : rows.length - 1) : cur + delta;
  next = Math.max(0, Math.min(rows.length - 1, next));
  const nextId = rows[next].id;
  setId(nextId);
  setTab('preview');
  if (typeof window !== 'undefined' && window.requestAnimationFrame) {
   window.requestAnimationFrame(() => {
    const el = document.querySelector('.lux-item[data-id="' + nextId + '"]');
    if (el && el.scrollIntoView) el.scrollIntoView({block: 'nearest'});
   });
  }
 };
 const onMainKeyDown = e => {
  if (e.defaultPrevented || e.ctrlKey || e.metaKey || e.altKey) return;
  const t = e.target;
  if (t && t.closest && t.closest('.lux-search, .lux-cat')) return;
  const tag = t && t.tagName ? t.tagName.toLowerCase() : '';
  if (tag === 'input' || tag === 'textarea' || tag === 'select') return;
  const inList = t && t.closest && t.closest('.lux-list');
  const k = e.key.toLowerCase();
  if (k === 'j' || (inList && e.key === 'ArrowDown')) { e.preventDefault(); moveBy(1); }
  else if (k === 'k' || (inList && e.key === 'ArrowUp')) { e.preventDefault(); moveBy(-1); }
 };
 const applyQuery = term => {
  setQ(term);
  setLimit(40);
  setSugIndex(0);
  addRecent(term);
  setSearchOpen(false);
 };
 const clearSearch = () => {
  setQ('');
  setLimit(40);
  setSugIndex(0);
  setSearchOpen(true);
  if (searchInput.current) searchInput.current.focus();
 };
 const chooseRow = x => {
  selectRow(x);
  setSearchOpen(false);
  if (needle) addRecent(needle);
 };
 const onSearchKeyDown = e => {
  if (e.key === 'ArrowDown') {
   e.preventDefault();
   if (!searchOpen) setSearchOpen(true);
   if (suggestions.length) setSugIndex(i => (i + 1) % suggestions.length);
  } else if (e.key === 'ArrowUp') {
   e.preventDefault();
   if (!searchOpen) setSearchOpen(true);
   if (suggestions.length) setSugIndex(i => (i - 1 + suggestions.length) % suggestions.length);
  } else if (e.key === 'Enter') {
   e.preventDefault();
   if (!needle) return;
   const picked = suggestions[sugIdx];
   if (picked) chooseRow(picked);
   else { addRecent(needle); setSearchOpen(false); }
  } else if (e.key === 'Escape') {
   e.preventDefault();
   setSearchOpen(false);
  }
 };
 const openCat = () => { setSearchOpen(false); setCatAct(catIndex); setCatOpen(true); };
 const chooseCat = i => { setCat(cats[i].value); setLimit(40); setCatAct(i); setCatOpen(false); };
 const onCatKeyDown = e => {
  const k = e.key;
  if (!catOpen) {
   if (k === 'ArrowDown' || k === 'ArrowUp' || k === 'Enter' || k === ' ') {
    e.preventDefault(); e.stopPropagation(); openCat();
   }
   return;
  }
  if (k === 'ArrowDown') { e.preventDefault(); e.stopPropagation(); setCatAct(i => (i + 1) % cats.length); }
  else if (k === 'ArrowUp') { e.preventDefault(); e.stopPropagation(); setCatAct(i => (i - 1 + cats.length) % cats.length); }
  else if (k === 'Home') { e.preventDefault(); e.stopPropagation(); setCatAct(0); }
  else if (k === 'End') { e.preventDefault(); e.stopPropagation(); setCatAct(cats.length - 1); }
  else if (k === 'Enter' || k === ' ') { e.preventDefault(); e.stopPropagation(); chooseCat(activeCat); }
  else if (k === 'Escape') { e.preventDefault(); e.stopPropagation(); setCatOpen(false); }
  else if (k.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) {
   const lower = k.toLowerCase();
   for (let step = 1; step <= cats.length; step++) {
    const i = (activeCat + step) % cats.length;
    if (cats[i].label.toLowerCase().startsWith(lower)) { e.preventDefault(); setCatAct(i); break; }
   }
  }
 };
 const searchEl = h('div', {className: 'lux-search' + (searchOpen ? ' is-open' : ''), onFocus: () => setSearchOpen(true), onBlur: e => { if (!e.currentTarget.contains(e.relatedTarget)) setSearchOpen(false); }},
  h('div', {className: 'lux-search-bar'},
   h('button', {type: 'button', className: 'lux-search-ico', 'aria-label': '聚焦搜索', onClick: () => { setSearchOpen(true); if (searchInput.current) searchInput.current.focus(); }}, SearchIcon()),
   h('input', {ref: searchInput, type: 'text', placeholder: '搜索名称、用途或编号', 'aria-label': '搜索组件', 'aria-expanded': searchOpen, 'aria-controls': 'lux-search-pop', 'aria-activedescendant': searchOpen && needle && suggestions.length ? 'lux-sug-' + sugIdx : undefined, value: q, onFocus: () => setSearchOpen(true), onChange: e => { setQ(e.target.value); setLimit(40); setSugIndex(0); setSearchOpen(true); }, onKeyDown: onSearchKeyDown}),
   q && h('button', {type: 'button', className: 'lux-search-clear', 'aria-label': '清空搜索', onClick: clearSearch}, CloseIcon())
  ),
  searchOpen && h('div', {className: 'lux-search-pop', id: 'lux-search-pop'},
   needle ? (suggestions.length ? [h('p', {key: 'label', className: 'lux-pop-label'}, '匹配组件 · ' + rows.length)].concat(suggestions.map((x, i) => h('button', {key: x.id, id: 'lux-sug-' + i, type: 'button', className: 'lux-sug' + (i === sugIdx ? ' is-act' : ''), onMouseEnter: () => setSugIndex(i), onClick: () => chooseRow(x)}, h('span', {className: 'lux-sug-id'}, x.id), h('span', {className: 'lux-sug-title'}, highlight(x.zh?.title || x.title, needle)), h('span', {className: 'lux-sug-hint'}, '打开预览')))) : h('div', {className: 'lux-search-empty'}, '没有匹配的组件，试试更短的关键词。')) : [
    recent.length > 0 && h('div', {key: 'recent'}, h('p', {className: 'lux-pop-label'}, '最近搜索'), h('div', {className: 'lux-chips'}, recent.map(term => h('button', {key: term, type: 'button', className: 'lux-chip', onClick: () => applyQuery(term)}, term)))),
    h('div', {key: 'quick'}, h('p', {className: 'lux-pop-label'}, '试试这些'), h('div', {className: 'lux-chips'}, QUICK.map(term => h('button', {key: term, type: 'button', className: 'lux-chip', onClick: () => applyQuery(term)}, term))))
   ]
  )
 );
 const catEl = h('div', {className: 'lux-cat', onBlur: e => { if (!e.currentTarget.contains(e.relatedTarget)) setCatOpen(false); }},
  h('button', {type: 'button', className: 'lux-cat-btn' + (catOpen ? ' is-open' : ''), 'aria-haspopup': 'listbox', 'aria-expanded': catOpen, 'aria-controls': 'lux-cat-pop', 'aria-label': '组件分类：' + (cats[catIndex]?.label || '全部分类'), onClick: () => { if (catOpen) setCatOpen(false); else openCat(); }, onKeyDown: onCatKeyDown},
   h('span', {className: 'lux-cat-val'}, cats[catIndex]?.label || '全部分类'),
   h('svg', {className: 'lux-cat-chev', viewBox: '0 0 24 24', 'aria-hidden': true}, h('path', {d: 'M6 9l6 6 6-6'}))
  ),
  catOpen && h('div', {className: 'lux-cat-pop', id: 'lux-cat-pop', role: 'listbox', 'aria-label': '组件分类', style: {'--idx': activeCat}},
   h('span', {className: 'lux-cat-hl', 'aria-hidden': true}),
   cats.map((c, i) => h('button', {key: c.value || 'all', id: 'lux-cat-opt-' + i, type: 'button', role: 'option', 'aria-selected': c.value === cat, tabIndex: -1, className: 'lux-cat-opt' + (i === activeCat ? ' is-act' : ''), onMouseDown: e => e.preventDefault(), onMouseEnter: () => setCatAct(i), onClick: () => chooseCat(i)},
    h('span', {className: 'lux-cat-opt-label'}, c.label),
    h('span', {className: 'lux-cat-check', 'aria-hidden': true}, c.value === cat ? CheckMark() : null)
   ))
  )
 );
 return h('main', {className: 'lux', onKeyDown: onMainKeyDown},
  h('style', null, STYLE),
  h('header', {className: 'lux-head'},
   h('div', {className: 'lux-brand'},
    h('span', {className: 'lux-mark', 'aria-hidden': true}, '◈'),
    h('div', null, h('h1', null, 'Lucian 组件库'), h('p', {className: 'lux-sub'}, '本地组件源码 · 原版代码与许可保留'))
   ),
   h('div', {className: 'lux-tools'}, searchEl, catEl)
  ),
  h('div', {className: 'lux-meta'},
   h('span', {className: 'lux-count'}, '找到 ', h('b', null, String(rows.length)), ' 个组件'),
   h('span', {className: 'lux-kbd'}, h('kbd', null, 'J'), h('kbd', null, 'K'), '切换组件')
  ),
  h('div', {className: 'lux-grid'},
   h('div', {className: 'lux-list', role: 'region', 'aria-label': '组件列表'},
    rows.length === 0 ? h('div', {className: 'lux-empty'}, '没有找到匹配的组件', h('button', {type: 'button', onClick: () => { setQ(''); setCat(''); setLimit(40); setSugIndex(0); }}, '清空搜索和筛选')) : rows.slice(0, limit).map(x => h('button', {key: x.id, type: 'button', className: 'lux-item', 'data-id': x.id, 'aria-pressed': x.id === id, onClick: () => selectRow(x)},
     h('span', {className: 'lux-item-id', 'aria-hidden': true}, x.id),
     h('span', {className: 'lux-item-title'}, x.zh?.title || x.title)
    )),
    rows.length > limit && h('button', {type: 'button', className: 'lux-more', onClick: () => setLimit(limit + 40)}, '显示更多 · 还有 ' + (rows.length - limit) + ' 项')
   ),
   active && h('section', {className: 'lux-preview', role: 'region', 'aria-label': '组件详情'},
    h('div', {className: 'lux-pv-top'},
     h('div', {className: 'lux-pv-copy'},
      h('div', {className: 'lux-eyebrow'}, 'COMPONENT ' + active.id),
      h('h2', null, active.zh?.title || active.title),
      h('p', {className: 'lux-summary'}, active.zh?.summary || active.summary)
     ),
     h('button', {type: 'button', className: 'lux-copy' + (copied ? ' is-copied' : ''), onClick: copy, 'aria-label': copied ? '已复制源码' : '复制源码', title: copied ? '已复制源码' : '复制源码'},
      h('span', {className: 'lux-copy-ico', 'aria-hidden': true}, CopyIcon(), CopyOkIcon()),
      h('span', null, copied ? '已复制' : '复制源码')
     )
    ),
    !active.zh && h('small', null, '此条尚未翻译'),
    h('div', {className: 'lux-tabbar'},
     h('div', {className: 'lux-seg', role: 'tablist', 'aria-label': '组件内容视图', style: {'--seg': tab === 'source' ? 1 : 0}},
      h('span', {className: 'lux-seg-thumb', 'aria-hidden': true}),
      h('button', {type: 'button', role: 'tab', id: 'lux-tab-preview', 'aria-controls': 'lux-view-preview', 'aria-selected': tab === 'preview', tabIndex: tab === 'preview' ? 0 : -1, onClick: () => setTab('preview')}, '预览'),
      h('button', {type: 'button', role: 'tab', id: 'lux-tab-source', 'aria-controls': 'lux-view-source', 'aria-selected': tab === 'source', tabIndex: tab === 'source' ? 0 : -1, onClick: () => setTab('source')}, '源码')
     )
    ),
    h('div', {className: 'lux-pane', id: 'lux-view-preview', role: 'tabpanel', 'aria-labelledby': 'lux-tab-preview', hidden: tab !== 'preview'},
     h('p', {className: 'lux-warn'}, h('span', {className: 'lux-warn-dot', 'aria-hidden': true}), h('span', null, '交互预览会运行组件脚本并访问网络资源；请仅使用模拟数据，勿输入真实或敏感信息。表单提交、弹窗及顶层导航受限。')),
     h('iframe', {title: '组件交互预览', sandbox: 'allow-scripts', srcDoc: preview(active)})
    ),
    h('div', {className: 'lux-pane', id: 'lux-view-source', role: 'tabpanel', 'aria-labelledby': 'lux-tab-source', hidden: tab !== 'source'},
     h('div', {className: 'lux-source-head'}, h('span', null, '原始代码 · 只读'), h('span', null, 'MIT License')),
     h('textarea', {className: 'lux-code', readOnly: true, value: active.code, 'aria-label': '组件源码'})
    )
   )
  ),
  h('div', {className: 'lux-toasts', 'aria-live': 'polite'},
   toasts.map(t => h('div', {key: t.id, className: 'lux-toast ' + (t.kind === 'ok' ? 'is-ok' : 'is-err')},
    h('span', {className: 'lux-toast-ico', 'aria-hidden': true}, t.kind === 'ok' ? CheckMark() : CloseIcon()),
    h('span', {className: 'lux-toast-msg'}, t.text),
    h('button', {type: 'button', className: 'lux-toast-close', 'aria-label': '关闭提示', onClick: () => setToasts(list => list.filter(x => x.id !== t.id))}, CloseIcon())
   ))
  )
 );
}
function apply(ctx) { ctx.inject(['slots','layout'], scoped => {const disposers=[]; disposers.push(scoped.slots.inject('sidebar.panellist',()=>scoped.slots.register({name:'sidebar.panellist',id:'lucian-uxui',order:46,label:()=> 'Lucian 组件库'},Icon))); disposers.push(scoped.slots.inject('main',()=>scoped.slots.register({name:'main',key:'lucian-uxui'},Panel))); return ()=>disposers.forEach(x=>x()); }); }
module.exports={apply};
