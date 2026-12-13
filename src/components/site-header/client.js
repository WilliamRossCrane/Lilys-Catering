/** Keep anchor and focus targets below the sticky header, including after text resizing. */
export function mountSiteHeader(header) {
  const measure = () =>
    document.documentElement.style.setProperty(
      '--header-height',
      `${header.getBoundingClientRect().height}px`,
    );
  measure();
  new ResizeObserver(measure).observe(header);
}
