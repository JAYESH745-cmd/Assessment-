import type React from 'react';
import {IconFlask, IconPeople, IconChartSearch, IconClipboard} from '../icons';

export type NodePosition = 'top-right' | 'bottom-right' | 'left';

export interface PersonaNode {
  position: NodePosition;
  icon: React.FC;
  title: string;
  titleMuted: string; // final word(s) rendered in muted color
  description: string;
}

export interface Persona {
  name: string;
  subtitle: string;
  narrative: string;
  nodes: PersonaNode[];
}

export const STANLEY: Persona = {
  name: 'Jayesh',
  subtitle: 'software developer',
  narrative:
    'B.Tech CS student at Bennett University, now building production AI features as a Software Developer Intern at DotConverse.',
  nodes: [
    {
      position: 'bottom-right',
      icon: IconChartSearch,
      title: 'Software Developer',
      titleMuted: 'Intern',
      description: 'DotConverse — job scraping pipeline & AI voice call workflows.',
    },
    {
      position: 'left',
      icon: IconFlask,
      title: 'Full-Stack &',
      titleMuted: 'ML Skills',
      description: 'React, Node.js, TypeScript, TensorFlow, OpenCV, and more.',
    },
  ],
};

export const MARIE: Persona = {
  name: 'Arora',
  subtitle: 'project builder',
  narrative:
    'Builds AI-powered platforms end to end — chatbots, content tools, and learning experiences — with Next.js, Node.js, and LLM integrations.',
  nodes: [
    {
      position: 'top-right',
      icon: IconClipboard,
      title: 'webWhisper —',
      titleMuted: 'AI Chatbots',
      description: 'Multi-tenant chatbot SaaS built with Next.js & TypeScript.',
    },
    {
      position: 'left',
      icon: IconFlask,
      title: 'CreatorHub —',
      titleMuted: 'AI Content',
      description: 'AI text, image generation & editing tools on the PERN stack.',
    },
    {
      position: 'bottom-right',
      icon: IconPeople,
      title: 'Memora —',
      titleMuted: 'AI Learning',
      description: 'MERN platform for AI-assisted explanations & progress tracking.',
    },
  ],
};
