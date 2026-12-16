/**
 * Build-time guard: every spoke the hub links to must be listed in spokes.ts.
 *
 * spokes.ts is the only place spoke sitemaps reach crawlers (robots.txt and
 * the sitemap indexes are generated from it), but the cards that link the
 * spokes live in landings*.ts. Adding a card and forgetting spokes.ts leaves
 * the new repo out of robots.txt and the sitemap index without any visible
 * symptom, so the robots.txt and /sitemap.xml routes call this and the build
 * fails instead.
 *
 * Kept out of spokes.ts on purpose: astro.config.mjs imports that file, and
 * the config loader does not resolve the `@i18n/*` aliases landings*.ts use.
 */
import { spokes } from '@data/spokes';
import { deepDives, projects, studyNotes, type LandingCard } from '@data/landings';
import { deepDivesIt, projectsIt, studyNotesIt } from '@data/landings-it';
import { deepDivesEs, projectsEs, studyNotesEs } from '@data/landings-es';
import { deepDivesDe, projectsDe, studyNotesDe } from '@data/landings-de';

// Card lists whose links point at separate repos (study notes, deep dives and
// projects). Cert reviews and resources are pages of this repo, so they are
// covered by @astrojs/sitemap and are not checked here.
const spokeCards: LandingCard[] = [
  ...studyNotes,
  ...deepDives,
  ...projects,
  ...studyNotesIt,
  ...deepDivesIt,
  ...projectsIt,
  ...studyNotesEs,
  ...deepDivesEs,
  ...projectsEs,
  ...studyNotesDe,
  ...deepDivesDe,
  ...projectsDe,
];

/** First path segment of an absolute link on `origin`, or null for any other link. */
function spokeSlug(href: string, origin: string): string | null {
  const url = new URL(href, origin);
  if (url.origin !== origin) return null;
  return url.pathname.split('/').filter(Boolean)[0] ?? null;
}

/** Throws if a published card links a spoke that spokes.ts does not list. */
export function assertSpokesListed(origin: string): void {
  const listed = new Set(spokes.map((s) => s.slug));
  const missing = new Set<string>();

  for (const card of spokeCards) {
    // Unpublished projects have no live site yet, so no sitemap to advertise.
    if (card.comingSoon) continue;
    for (const href of [card.href, card.altHref]) {
      if (!href) continue;
      const slug = spokeSlug(href, origin);
      if (slug && !listed.has(slug)) missing.add(slug);
    }
  }

  if (missing.size > 0) {
    throw new Error(
      `Spoke(s) linked from landings*.ts but missing from src/data/spokes.ts: ` +
        `${[...missing].join(', ')}. Add them there so robots.txt and the ` +
        `sitemap index advertise their sitemaps.`,
    );
  }
}
