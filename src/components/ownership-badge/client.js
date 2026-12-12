/** Pulse while a badge is in view; CSS respects reduced-motion preferences. */
export function mountOwnershipBadges(badges) {
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        entry.target.classList.toggle('ownership-badge-seen', entry.isIntersecting);
      }
    },
    { threshold: 0.5 },
  );

  badges.forEach((badge) => observer.observe(badge));
}
