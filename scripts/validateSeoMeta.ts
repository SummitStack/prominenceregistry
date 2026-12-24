import peaksData from '../src/data/peaks';
import { curatedPeakLists, peakListDefinitions } from '../src/data/peakLists';
import {
  ABOUT_META_DESCRIPTION,
  ABOUT_META_TITLE,
  buildPeakSeoDescription,
  buildPeakSeoTitle,
  GLOSSARY_META_DESCRIPTION,
  GLOSSARY_META_TITLE,
  HOMEPAGE_META_DESCRIPTION,
  HOMEPAGE_META_TITLE,
  LISTS_META_DESCRIPTION,
  LISTS_META_TITLE,
  MAP_META_DESCRIPTION,
  MAP_META_TITLE,
  MAX_META_DESCRIPTION_LENGTH,
  MAX_META_TITLE_LENGTH,
  METHODOLOGY_META_DESCRIPTION,
  METHODOLOGY_META_TITLE,
} from '../src/lib/seoMeta.ts';

const errors: string[] = [];

function checkDescription(label: string, description: string): void {
  if (!description || description.trim().length === 0) {
    errors.push(`[${label}] meta description is required`);
    return;
  }

  if (description.length > MAX_META_DESCRIPTION_LENGTH) {
    errors.push(
      `[${label}] meta description is ${description.length} characters (max ${MAX_META_DESCRIPTION_LENGTH})`,
    );
  }
}

// Ranked list pages need a description long enough for Google to use. A
// short, generic one (the Top 100 page had 101 characters and named no
// peaks) leads Google to build the snippet from the table instead.
const MIN_LIST_META_DESCRIPTION_LENGTH = 120;

function checkListDescription(label: string, description: string): void {
  checkDescription(label, description);
  if (description && description.length < MIN_LIST_META_DESCRIPTION_LENGTH) {
    errors.push(
      `[${label}] meta description is ${description.length} characters (min ${MIN_LIST_META_DESCRIPTION_LENGTH} for list pages)`,
    );
  }
}

function checkTitle(label: string, title: string): void {
  if (!title || title.trim().length === 0) {
    errors.push(`[${label}] title is required`);
    return;
  }

  if (title.length > MAX_META_TITLE_LENGTH) {
    errors.push(
      `[${label}] title is ${title.length} characters (max ${MAX_META_TITLE_LENGTH})`,
    );
  }
}

checkDescription('homepage', HOMEPAGE_META_DESCRIPTION);
checkDescription('glossary', GLOSSARY_META_DESCRIPTION);
checkDescription('about', ABOUT_META_DESCRIPTION);
checkDescription('lists', LISTS_META_DESCRIPTION);
checkDescription('map', MAP_META_DESCRIPTION);
checkDescription('methodology', METHODOLOGY_META_DESCRIPTION);

checkTitle('homepage', HOMEPAGE_META_TITLE);
checkTitle('glossary', GLOSSARY_META_TITLE);
checkTitle('about', ABOUT_META_TITLE);
checkTitle('lists', LISTS_META_TITLE);
checkTitle('map', MAP_META_TITLE);
checkTitle('methodology', METHODOLOGY_META_TITLE);

const publishedPeaks = peaksData.filter((peak) => peak.published === true);

for (const peak of publishedPeaks) {
  checkDescription(peak.slug, buildPeakSeoDescription(peak));
  checkTitle(peak.slug, buildPeakSeoTitle(peak));
}

for (const list of peakListDefinitions) {
  checkListDescription(`lists/${list.slug}`, list.description);
  checkTitle(`lists/${list.slug}`, `${list.title} | Prominence Registry`);
}

for (const list of curatedPeakLists) {
  checkListDescription(`lists/${list.slug}`, list.description);
  checkTitle(`lists/${list.slug}`, `${list.title} | Prominence Registry`);
}

const pageCount = publishedPeaks.length + 5 + peakListDefinitions.length + curatedPeakLists.length;

if (errors.length > 0) {
  console.error('\n❌ SEO meta validation failed:\n');
  for (const error of errors) {
    console.error(`  ${error}`);
  }
  process.exit(1);
}

console.log(
  `✅ SEO meta valid — ${pageCount} indexable pages: titles ≤ ${MAX_META_TITLE_LENGTH} chars, descriptions ≤ ${MAX_META_DESCRIPTION_LENGTH} chars`,
);
