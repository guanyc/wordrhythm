/** Canonical site origin, used for attribution links when embedded elsewhere. */
export const SITE_ORIGIN = "https://wordrhythm.app";

/**
 * True when this page is framed by a page on another origin. Reading
 * window.top.location throws for a cross-origin parent, which is the signal;
 * top-level visits and same-origin frames return false. Used to show an
 * attribution link only when someone else embeds a player.
 */
export function isEmbeddedOnOtherSite(): boolean {
  try {
    if (window.top === null || window.top === window.self) return false;
    return window.top.location.origin !== window.location.origin;
  } catch {
    return true;
  }
}
