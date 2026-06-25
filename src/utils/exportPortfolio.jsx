import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import PortfolioLayoutLegacy from '../components/portfolio/PortfolioLayoutLegacy';
import portfolioCss from '../components/portfolio/portfolio-themes.css?raw';
import { isHtmlTheme } from '../components/portfolio/themeConfig';
import { renderThemeHTML } from './renderTheme';

function escapeAttribute(value) {
  return String(value || '').replace(/[&"<>]/g, (character) => ({
    '&': '&amp;', '"': '&quot;', '<': '&lt;', '>': '&gt;',
  })[character]);
}

export function generatePortfolioHTML(data) {
  const themeId = data?.settings?.theme;
  // 4 new HTML themes: download the exact same HTML that powers the preview.
  if (isHtmlTheme(themeId)) {
    return renderThemeHTML(themeId, data);
  }
  // Legacy React themes: render via SSR + bundled CSS.
  const markup = renderToStaticMarkup(createElement(PortfolioLayoutLegacy, { data, interactive: true }));
  const name = data.personal?.name || 'Portfolio';
  const title = data.personal?.title ? `${name} — ${data.personal.title}` : name;
  const description = data.personal?.bio || `${name}'s professional portfolio`;

  return `<!doctype html>
<html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escapeAttribute(title)}</title><meta name="description" content="${escapeAttribute(description)}">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Archivo:wght@300;400;500;600&family=JetBrains+Mono:wght@400;500;600&family=Space+Grotesk:wght@300;400;500;600;700&family=Syne:wght@400;600;700;800&display=swap" rel="stylesheet">
<style>html,body{margin:0;min-height:100%}${portfolioCss}.reveal-item{opacity:1;transform:none}</style></head><body>${markup}
<script>
document.querySelectorAll('a[href^="#"]').forEach(function(link){link.addEventListener('click',function(event){var target=document.querySelector(link.getAttribute('href'));if(target){event.preventDefault();target.scrollIntoView({behavior:'smooth'})}})});
var canvas=document.querySelector('.particle-canvas');if(canvas){var ctx=canvas.getContext('2d'),dots=[],frame;function size(){canvas.width=innerWidth;canvas.height=innerHeight;dots=Array.from({length:Math.min(70,Math.floor(innerWidth/14))},function(){return{x:Math.random()*innerWidth,y:Math.random()*innerHeight,vx:(Math.random()-.5)*.35,vy:(Math.random()-.5)*.35}})}function draw(){ctx.clearRect(0,0,canvas.width,canvas.height);ctx.fillStyle='rgba(247,184,1,.5)';dots.forEach(function(p){p.x=(p.x+p.vx+canvas.width)%canvas.width;p.y=(p.y+p.vy+canvas.height)%canvas.height;ctx.beginPath();ctx.arc(p.x,p.y,1.2,0,Math.PI*2);ctx.fill()});frame=requestAnimationFrame(draw)}size();addEventListener('resize',size);frame=requestAnimationFrame(draw)}
</script></body></html>`;
}
