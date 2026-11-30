/**
 * Theme-matched tab icon. Some browsers (e.g. Opera) ignore prefers-color-scheme inside icon.svg and
 * media="" on <link rel="icon">, so this tiny inline script points every rel="icon" link at the
 * dark sigil on light themes and the white sigil on dark themes, and swaps live when the theme changes.
 * Without JS, icon.svg (adaptive) and favicon.ico stay the defaults.
 */
export const THEME_FAVICON_JS = `(function(){try{var m=window.matchMedia&&matchMedia("(prefers-color-scheme: dark)");if(!m)return;window.__nrgIconMq=m;function a(){var d=m.matches,s=d?"/icon-light.svg":"/icon-dark.svg",p=d?"/icon-light-32.png":"/icon-dark-32.png",l=document.querySelectorAll('link[rel~="icon"]');for(var i=0;i<l.length;i++){var e=l[i],w=e.type==="image/svg+xml"?s:p;if(e.getAttribute("href")!==w){e.setAttribute("href",w);if(w===p)e.setAttribute("type","image/png");e.removeAttribute("media")}}}a();document.addEventListener("DOMContentLoaded",a);m.addEventListener?m.addEventListener("change",a):m.addListener(a);new MutationObserver(function(r){for(var i=0;i<r.length;i++)for(var j=0;j<r[i].addedNodes.length;j++)if(r[i].addedNodes[j].nodeName==="LINK"){a();return}}).observe(document.documentElement,{childList:true,subtree:true})}catch(e){}})();`;
