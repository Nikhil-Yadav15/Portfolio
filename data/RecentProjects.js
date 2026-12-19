import React from 'react';
import { PORTFOLIO } from './portfolio';

export const RecentProjects = PORTFOLIO.projects.map((proj) => ({
  id: proj.id,
  title: proj.categoryTitle,
  description: proj.categoryDesc,
  card: {
    id: proj.id,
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
    overview: proj.overview,
    content: () => (
      <div>
        <p>{proj.overview}</p>
      </div>
    ),
  },
}));
