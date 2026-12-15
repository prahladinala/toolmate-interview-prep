import fs from 'fs/promises';
import path from 'path';
import { cache } from 'react';
import { TopicContent, TechStack } from '@/types/content';

const CONTENT_DIR = path.join(process.cwd(), 'src/content');

export const getTopicContent = cache(
  async (techId: string, topicId: string): Promise<TopicContent | null> => {
    try {
      const filePath = path.join(CONTENT_DIR, techId, `${topicId}.json`);
      const fileContent = await fs.readFile(filePath, 'utf-8');
      return JSON.parse(fileContent) as TopicContent;
    } catch (error) {
      console.error(`Failed to load topic content for ${techId}/${topicId}:`, error);
      return null;
    }
  }
);

export const getTechStackMeta = cache(
  async (techId: string): Promise<TechStack | null> => {
    try {
      const filePath = path.join(CONTENT_DIR, techId, 'meta.json');
      const fileContent = await fs.readFile(filePath, 'utf-8');
      return JSON.parse(fileContent) as TechStack;
    } catch (error) {
      console.error(`Failed to load tech stack meta for ${techId}:`, error);
      return null;
    }
  }
);

export const getAllTechStacks = cache(async (): Promise<TechStack[]> => {
  try {
    const dirs = await fs.readdir(CONTENT_DIR, { withFileTypes: true });
    const stackResults = await Promise.all(
      dirs
        .filter((dir) => dir.isDirectory())
        .map((dir) => getTechStackMeta(dir.name))
    );
    return stackResults.filter((meta): meta is TechStack => meta !== null);
  } catch (error) {
    console.error('Failed to load all tech stacks:', error);
    return [];
  }
});
