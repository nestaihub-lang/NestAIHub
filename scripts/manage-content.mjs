#!/usr/bin/env node
/**
 * NestAIHub Safe File-Based Content Management CLI
 * Usage:
 *   node scripts/manage-content.mjs list
 *   node scripts/manage-content.mjs new "My Article Title" "AI Guides"
 *   node scripts/manage-content.mjs publish <slug>
 *   node scripts/manage-content.mjs draft <slug>
 *   node scripts/manage-content.mjs delete <slug>
 */
import fs from 'node:fs';
import path from 'node:path';
import readline from 'node:readline';

const BLOG_DIR = path.resolve(process.cwd(), 'src/content/blog');
const CATEGORIES = [
  'AI Guides',
  'AI Reviews',
  'AI Comparisons',
  'AI for Students',
  'AI for Business',
  'Online Tools Tutorials',
  'Technology Guides',
];

function slugify(text) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, ' ')
    .trim()
    .replace(/\s+/g, '-');
}

const [, , command, arg1, arg2] = process.argv;

if (command === 'list') {
  const files = fs.readdirSync(BLOG_DIR).filter((f) => f.endsWith('.md')).sort();
  console.log(`Found ${files.length} articles in src/content/blog:\n`);
  for (const file of files) {
    const raw = fs.readFileSync(path.join(BLOG_DIR, file), 'utf8');
    const isDraft = /^draft:\s*true/m.test(raw);
    const titleMatch = raw.match(/^title:\s*"?(.*?)"?$/m);
    console.log(`- ${file.replace(/\.md$/, '')} [${isDraft ? 'DRAFT' : 'PUBLISHED'}] — ${titleMatch ? titleMatch[1] : ''}`);
  }
} else if (command === 'new') {
  const title = arg1;
  const category = arg2 || 'AI Guides';
  if (!title) {
    console.error('Error: Provide an article title. Example: node scripts/manage-content.mjs new "My Guide" "AI Guides"');
    process.exit(1);
  }
  if (!CATEGORIES.includes(category)) {
    console.error(`Error: Category must be one of: ${CATEGORIES.join(', ')}`);
    process.exit(1);
  }
  const slug = slugify(title);
  const filePath = path.join(BLOG_DIR, `${slug}.md`);
  if (fs.existsSync(filePath)) {
    console.error(`Error: ${slug}.md already exists.`);
    process.exit(1);
  }
  const today = new Date().toISOString().slice(0, 10);
  const template = `---
title: "${title.replace(/"/g, '\\"')}"
description: "Write a clear 120-155 character summary here."
category: "${category}"
pubDate: ${today}
author: "NestAIHub Editorial Team"
draft: true
readingTime: "5 min read"
relatedTools: ["word-counter"]
---

Write your introduction here.

## Main Section

Add practical steps and examples here.

## Frequently Asked Questions

### Example Question?

Provide a clear, accurate answer.
`;
  fs.writeFileSync(filePath, template, 'utf8');
  console.log(`Created draft article: src/content/blog/${slug}.md`);
} else if (command === 'publish' || command === 'draft') {
  const slug = arg1;
  if (!slug) {
    console.error(`Error: Provide a slug. Example: node scripts/manage-content.mjs ${command} my-article`);
    process.exit(1);
  }
  const filePath = path.join(BLOG_DIR, `${slug}.md`);
  if (!fs.existsSync(filePath)) {
    console.error(`Error: Article not found: ${filePath}`);
    process.exit(1);
  }
  let raw = fs.readFileSync(filePath, 'utf8');
  const nextVal = command === 'draft' ? 'true' : 'false';
  if (/^draft:\s*(true|false)/m.test(raw)) {
    raw = raw.replace(/^draft:\s*(true|false)/m, `draft: ${nextVal}`);
  } else {
    raw = raw.replace(/^---\r?\n/, `---\ndraft: ${nextVal}\n`);
  }
  fs.writeFileSync(filePath, raw, 'utf8');
  console.log(`Updated ${slug}.md -> draft: ${nextVal}`);
} else if (command === 'delete') {
  const slug = arg1;
  if (!slug) {
    console.error('Error: Provide a slug to delete.');
    process.exit(1);
  }
  const filePath = path.join(BLOG_DIR, `${slug}.md`);
  if (!fs.existsSync(filePath)) {
    console.error(`Error: Article not found: ${filePath}`);
    process.exit(1);
  }
  const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
  rl.question(`Are you sure you want to delete "${slug}.md"? (yes/no): `, (answer) => {
    rl.close();
    if (answer.trim().toLowerCase() === 'yes') {
      fs.unlinkSync(filePath);
      console.log(`Deleted ${slug}.md`);
    } else {
      console.log('Cancelled.');
    }
  });
} else {
  console.log('NestAIHub Content Manager\nCommands: list | new <title> [category] | publish <slug> | draft <slug> | delete <slug>');
}
