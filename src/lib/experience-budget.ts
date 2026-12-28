/**
 * How many live 3D experiences a phone may run: one.
 *
 * Each live `<thridify-view>` costs 550 to 720 MB in Safari's engine. The home
 * page has five and the viewer starts every one it finds, so a phone held about
 * 1.5 GB within seconds of loading and iOS killed the tab
 * (aapastech/tyashin-platform#250). The viewer does not read
 * `data-thridify-mode` yet; until it does, the site enforces the limit.
 *
 * Removing a viewer gives back little of its memory, so the limit has to be on
 * STARTING them:
 *   - the first experience the visitor scrolls to starts by itself, once per
 *     page load;
 *   - every other one shows its picture and starts on tap, and the one that was
 *     live goes back to its picture;
 *   - if this tab died while one was live, nothing starts by itself again, so a
 *     reload cannot loop.
 * Desktop is not limited.
 *
 * No imports on purpose: tests/experience-budget.test.mjs runs this directly.
 */

/** Phones and tablets, plus phone-width windows. */
export const LIMITED_DEVICE_QUERY = '(pointer: coarse), (max-width: 767px)';

const LIVE_KEY = 'thridify-site:3d-live';
const DIED_KEY = 'thridify-site:3d-died';

type Store = Pick<Storage, 'getItem' | 'setItem' | 'removeItem'>;

export function createExperienceBudget(store: Store | null) {
  let holder: { stop: () => void } | null = null;
  let autoStartUsed = false;

  // Storage can throw (blocked cookies); the limit must hold without it.
  const attempt = <T>(fn: (s: Store) => T): T | null => {
    try {
      return store ? fn(store) : null;
    } catch {
      return null;
    }
  };

  // Leaving or hiding the page clears LIVE_KEY, so finding it on load means
  // the previous page in this tab never got to leave.
  if (attempt((s) => s.getItem(LIVE_KEY))) {
    attempt((s) => s.setItem(DIED_KEY, '1'));
    attempt((s) => s.removeItem(LIVE_KEY));
  }

  return {
    mayAutoStart: () => !autoStartUsed && !attempt((s) => s.getItem(DIED_KEY)),
    /** Take the one live slot; whoever held it is stopped. Returns a release. */
    start(stop: () => void): () => void {
      const me = { stop };
      const previous = holder;
      holder = me;
      autoStartUsed = true;
      previous?.stop();
      attempt((s) => s.setItem(LIVE_KEY, '1'));
      return () => {
        if (holder !== me) return;
        holder = null;
        attempt((s) => s.removeItem(LIVE_KEY));
      };
    },
    pageHidden: () => void attempt((s) => s.removeItem(LIVE_KEY)),
    pageShown: () => {
      if (holder) attempt((s) => s.setItem(LIVE_KEY, '1'));
    },
  };
}

export type ExperienceBudget = ReturnType<typeof createExperienceBudget>;

let shared: ExperienceBudget | null = null;

/** The page's one budget. Browser only. */
export function experienceBudget(): ExperienceBudget {
  if (shared) return shared;
  let store: Store | null = null;
  try {
    store = window.sessionStorage;
  } catch {
    // Storage blocked: the limit still holds, only the crash memory is lost.
  }
  const budget = createExperienceBudget(store);
  window.addEventListener('pagehide', budget.pageHidden);
  window.addEventListener('pageshow', budget.pageShown);
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') budget.pageHidden();
    else budget.pageShown();
  });
  shared = budget;
  return budget;
}
