import type { Project } from './projects';

interface ReleaseHighlights {
  reviewedTag: string;
  source: string;
  changes: readonly [string, string] | readonly [string, string, string];
}

// Summaries of the current GitHub release or, for Store-only builds, its Pebble listing.
export const releaseHighlights: Record<string, ReleaseHighlights> = {
  dynamic: {
    reviewedTag: 'v1.0.6',
    source: 'https://github.com/xefensor/pebble-watchface-dynamic/releases/tag/v1.0.6',
    changes: [
      'On Time 2, optional black corners blend the face into the bezel. Turn them on under Layout → Display → Black corners.',
      'Palettes, fonts and other saved settings stay as they were. Round 2 is unchanged.',
    ],
  },
  halftone: {
    reviewedTag: 'v1.10.4',
    source: 'https://apps.repebble.com/48d7f4eab704414c8bc1fa7e',
    changes: [
      'Numbers and units stay together when space allows, including the rain percentage in the second reading.',
      'Activities have more room, and the watchface redraws less often.',
    ],
  },
  timer: {
    reviewedTag: 'v1.0.5',
    source: 'https://github.com/xefensor/pebble-app-timer/releases/tag/v1.0.5',
    changes: [
      'Running timers stay at the top, next to ring first. Choose More options → Sort timers → Shortest first to order saved timers by duration.',
      'Hold the middle button on a timer in the list to start, pause or resume it. A tap still opens the details.',
    ],
  },
  dashboard: {
    reviewedTag: 'v1.0.3',
    source: 'https://apps.repebble.com/603d814e961c40308c98ce63',
    changes: [
      'The battery gauge reflects the latest reading.',
      'Reordering pins and activities keeps keyboard focus, and the phone stops polling when the watch confirms receipt.',
    ],
  },
  'open-activity': {
    reviewedTag: 'v1.0.3',
    source: 'https://apps.repebble.com/59af0a59f7a34cb09a79bcbe',
    changes: [
      'Setup instructions appear after the watch confirms your saved settings.',
      'The phone stops checking for delivery once the watch responds.',
    ],
  },
  'chmu-weather': {
    reviewedTag: 'v1.0.5',
    source: 'https://github.com/xefensor/pebble-chmu-weather/releases/tag/v1.0.5',
    changes: [
      'Automatic station selection shows the station in use or tells you when no fresh reading is available.',
      'Refreshing keeps source details open and preserves keyboard focus.',
      'Unchanged settings no longer trigger another refresh. Yesterday’s daily values expire at midnight in Prague.',
    ],
  },
};

export function highlightsForProject(project: Pick<Project, 'slug' | 'name' | 'version' | 'tag' | 'repo' | 'publication' | 'storeOnly' | 'storeUrl'>): ReleaseHighlights | undefined {
  if (project.publication !== 'published') return undefined;
  const highlights = releaseHighlights[project.slug];
  const expectedSource = project.storeOnly ? project.storeUrl : `${project.repo?.replace(/\/$/, '')}/releases/tag/${project.tag}`;
  if (!highlights || !project.version || project.tag !== `v${project.version}` || highlights.reviewedTag !== project.tag || highlights.source !== expectedSource) {
    throw new Error(`Review release highlights for ${project.name} ${project.tag ?? '(missing tag)'} against its exact public release notes.`);
  }
  return highlights;
}
