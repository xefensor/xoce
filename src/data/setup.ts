import { consumerProjects } from './projects.ts';
import { screenshotGalleries } from './screenshots.ts';

export const setupReferenceHeadings = [
  { depth: 2, slug: 'illustrated-first-setup', text: 'A countdown on your watchface, in pictures' },
];

// These examples retain the exact releases their photos and reuse proofs cover.
const captureVersions = { dynamic: '1.0.2', halftone: '1.10.3' } as const;

export const setupExamples = Object.entries(captureVersions).map(([slug, captureVersion]) => {
  const project = consumerProjects.find(project => project.slug === slug)!;
  const landing = screenshotGalleries[slug].find(image => image.kind === 'phone' && image.version === captureVersion);
  const watch = screenshotGalleries[slug].find(image => image.kind === 'watch' && image.platform === 'gabbro' && /timer/i.test(image.title));
  if (!landing || !watch) throw Error(`Missing illustrated setup evidence for ${slug}`);
  const priority = {
    image: `/images/setup/${slug}-${captureVersion}-activity-setup-20261115.jpg`,
    width: 1363, height: 936, displayWidth: 512, displayHeight: 880, version: captureVersion,
    alt: `${project.name} phone settings: activity plugins enabled, Timer first in the priority list, and a confirmed phone save.`,
  };
  return {
    project, captureVersion, landing, watch,
    category: slug === 'dynamic' ? 'Activities' : 'Content & priority',
    landingCrop: slug === 'dynamic' ? { top: 0, height: 320 } : { top: 85, height: 160 },
    priority,
    save: {
      ...priority,
      image: slug === 'halftone' ? `/images/setup/halftone-${captureVersion}-save-state-20261115.jpg` : priority.image,
      alt: `${project.name}: phone settings saved, with a separate pending watch-delivery status.`,
      deliveryCrop: slug === 'halftone' ? { top: 320, height: 125 } : undefined,
      footerCrop: { top: 769, height: 111 },
    },
  };
});
