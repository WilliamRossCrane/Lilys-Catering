/**
 * Keep anchor and focus targets below the sticky header, including after text resizing.
 * @param {HTMLElement} header Shared header; mounted once for the document lifetime.
 */
export function mountSiteHeader(header) {
  const measure = () =>
    document.documentElement.style.setProperty(
      '--header-height',
      `${header.getBoundingClientRect().height}px`,
    );
  measure();
  new ResizeObserver(measure).observe(header);
}
