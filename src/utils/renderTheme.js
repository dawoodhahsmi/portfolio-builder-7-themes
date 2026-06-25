import { THEME_HTML, THEME_REPLACE_MAP } from '../themes/index';
import { DEFAULT_THEME } from '../components/portfolio/themeConfig';

function esc(value) {
  return String(value ?? '').replace(/[&<>"']/g, (c) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  })[c]);
}

function escAttr(value) {
  return esc(value);
}

// Replace all occurrences of `find` with `replacement` in `source`.
function replaceAll(source, find, replacement) {
  if (!find) return source;
  return source.split(find).join(replacement);
}

// Build name variants (lowercase + uppercase) so we replace "Dawood" and "DAWOOD".
function nameVariants(originalName, userName) {
  if (!userName) return [];
  const variants = [[originalName, userName]];
  if (originalName.toUpperCase() === originalName) {
    // Original is all caps — replace with caps user name
    variants[0][1] = userName.toUpperCase();
  }
  // Also do the lowercase-cased form
  const titleCase = originalName.charAt(0) + originalName.slice(1).toLowerCase();
  if (titleCase !== originalName) {
    variants.push([titleCase, userName]);
  }
  return variants;
}

/**
 * Render the chosen theme as a complete standalone HTML document with the
 * user's data injected. The same HTML is used for both the live preview
 * (via iframe srcdoc) and the downloadable file, so they match exactly.
 */
export function renderThemeHTML(themeId, data) {
  const id = THEME_HTML[themeId] ? themeId : DEFAULT_THEME;
  let html = THEME_HTML[id];
  const map = THEME_REPLACE_MAP[id] || {};

  const personal = data?.personal || {};
  const social = data?.social || {};

  const displayName = personal.name?.trim() || 'Your Name';
  const role = personal.title?.trim() || 'Creative Developer';
  const tagline = personal.tagline?.trim() || personal.bio?.trim() || '';
  const bio = personal.bio?.trim() || tagline || '';
  const email = personal.email?.trim() || '';
  const location = personal.location?.trim() || '';

  // ---- Title & meta description ----
  if (map.title) {
    const newTitle = `${displayName} — ${role}`;
    html = replaceAll(html, `<title>${map.title}</title>`, `<title>${esc(newTitle)}</title>`);
  }
  if (map.metaDesc) {
    const newDesc = tagline || `${displayName}'s portfolio`;
    html = replaceAll(html, map.metaDesc, esc(newDesc).replace(/"/g, '&quot;'));
  }

  // ---- Hero name (Dawood / DAWOOD) ----
  // We do specific known phrases first to avoid over-replacement.
  if (map.heroName && displayName) {
    const variants = nameVariants(map.heroName, displayName);
    for (const [from, to] of variants) {
      html = replaceAll(html, from, to);
    }
  }

  // ---- Bio sentence (replace the opening sentence + the rest of that paragraph) ----
  // We replace just the literal opener; user can add more details via tagline.
  if (map.bioOpen && bio) {
    html = replaceAll(html, map.bioOpen, esc(bio));
  }

  // ---- Email (mailto + display text) ----
  if (map.email && email) {
    html = replaceAll(html, `mailto:${map.email}`, `mailto:${escAttr(email)}`);
    html = replaceAll(html, map.email, esc(email));
  }

  // ---- Location ----
  if (map.locationLine && location) {
    html = replaceAll(html, map.locationLine, esc(location));
  }
  // Replace plain "Pakistan" mentions ONLY in description-style places handled above.
  // To avoid breaking design copy we do not globally replace "Pakistan".

  // ---- Role / title strings — appear in subtitles in some themes ----
  if (role) {
    html = replaceAll(html, 'Award-Winning Front End Developer', esc(role));
    html = replaceAll(html, 'Award-Winning Frontend Developer', esc(role));
    html = replaceAll(html, 'Award-Winning Front-End Developer & Creative Engineer', esc(role));
    html = replaceAll(html, 'Hackathon Champion & Creative Technologist', esc(role));
  }

  // ---- Social links: inject as data attrs the inline script reads ----
  const injection = `
<script id="__portfolio_user_data__">window.__PORTFOLIO_USER__ = ${JSON.stringify({
    name: displayName,
    role,
    tagline,
    bio,
    email,
    location,
    social: {
      github: social.github || '',
      linkedin: social.linkedin || '',
      twitter: social.twitter || '',
      dribbble: social.dribbble || '',
      youtube: social.youtube || '',
    },
  }).replace(/</g, '\\u003c')};</script>
<script>(function(){
  try {
    var u = window.__PORTFOLIO_USER__ || {};
    // Update any anchor whose href looks like a social URL with the user's link.
    document.querySelectorAll('a[href]').forEach(function(a){
      var href = a.getAttribute('href') || '';
      if (u.social && u.social.github && /github\\.com/i.test(href)) a.setAttribute('href', u.social.github);
      else if (u.social && u.social.linkedin && /linkedin\\.com/i.test(href)) a.setAttribute('href', u.social.linkedin);
      else if (u.social && u.social.twitter && /(twitter|x)\\.com/i.test(href)) a.setAttribute('href', u.social.twitter);
    });
  } catch (e) { /* no-op */ }
})();</script>`;

  // Inject right before </body>
  if (html.includes('</body>')) {
    html = html.replace('</body>', `${injection}\n</body>`);
  } else {
    html += injection;
  }

  return html;
}
