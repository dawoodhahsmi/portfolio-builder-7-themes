import { useMemo } from 'react';
import { renderThemeHTML } from '../../utils/renderTheme';
import { isHtmlTheme, DEFAULT_THEME } from './themeConfig';
import PortfolioLayoutLegacy from './PortfolioLayoutLegacy';

/**
 * Dispatcher: original React themes render via the legacy layout (unchanged),
 * the 4 HTML themes render inside an isolated iframe whose srcDoc is the
 * exact same HTML the user downloads.
 */
export default function PortfolioLayout({ data, compact = false, interactive = true }) {
  const themeId = data?.settings?.theme || DEFAULT_THEME;

  if (!isHtmlTheme(themeId)) {
    return <PortfolioLayoutLegacy data={data} compact={compact} interactive={interactive} />;
  }

  // HTML theme path
  const html = useMemo(() => renderThemeHTML(themeId, data), [themeId, data]);
  return (
    <div className={`portfolio-iframe-wrap ${compact ? 'is-compact' : ''}`}>
      <iframe
        title="Portfolio preview"
        srcDoc={html}
        sandbox="allow-scripts allow-same-origin"
        className="portfolio-iframe"
      />
    </div>
  );
}
