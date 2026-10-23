import React from 'react';
import { PORTFOLIO } from './portfolio';

// Automatically maps clean PORTFOLIO.projects schema with full backwards compatibility
export const RecentProjects = PORTFOLIO.projects.map((proj) => ({
  title: proj.categoryTitle,
  description: proj.categoryDesc,
  card: {
    title: proj.title,
    description: proj.tagline,
    src: proj.image,
    hoverGifUrl: proj.hoverGif,
    imageSrc: proj.image,
    ctaText: proj.ctaText,
    ctaLink: proj.liveUrl,
    githubLink: proj.githubUrl,
    tech: proj.tech,
    short: proj.short,
    content: () => (
      <div>
        <p>{proj.overview}</p>
      </div>
    ),
  },
}));
