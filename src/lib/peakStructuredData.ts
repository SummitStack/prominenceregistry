import { ORGANIZATION_NAME, SITE_URL } from './constants';
import { getOrganizationId, getWebSiteId } from './schema-generator';
import publishDates from '../data/peaks/publishDates.json';
import type { Peak } from '../types/peak';
import { buildPeakHeroAlt } from '../utils/imageHelpers';

export type PeakStructuredDataInput = {
  peak: Peak;
  peakPageUrl: string;
  seoTitle: string;
  seoDescription: string;
  imageUrl?: string;
  siteUrl?: string;
};

type PropertyValue = {
  '@type': 'PropertyValue';
  name: string;
  value: string;
};

type ImageObject = {
  '@type': 'ImageObject';
  '@id': string;
  url: string;
  contentUrl: string;
  caption: string;
  representativeOfPage: true;
};

const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;

const publishDateBySlug = publishDates as Record<string, string>;

/**
 * Article dates. dateModified is the peak's verification.lastChecked (also the
 * sitemap lastmod). datePublished is the day the page went live, from
 * src/data/peaks/publishDates.json (taken from git history); the 57 founding
 * ultras predate the repo's history, so they carry no datePublished.
 */
export function getPeakArticleDates(peak: Peak): { datePublished?: string; dateModified?: string } {
  const published = publishDateBySlug[peak.slug];
  const lastChecked = peak.verification?.lastChecked;
  const datePublished = typeof published === 'string' && ISO_DATE.test(published) ? published : undefined;
  let dateModified =
    typeof lastChecked === 'string' && ISO_DATE.test(lastChecked) ? lastChecked : undefined;
  // A page can be checked before it goes live; dateModified never precedes datePublished.
  if (datePublished && (!dateModified || dateModified < datePublished)) {
    dateModified = datePublished;
  }
  return {
    ...(datePublished ? { datePublished } : {}),
    ...(dateModified ? { dateModified } : {}),
  };
}

function isAbsoluteHttpUrl(value: string): boolean {
  try {
    const parsed = new URL(value);
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

function buildPrimaryHeroImageObject(
  peakPageUrl: string,
  imageUrl: string,
  caption: string,
): ImageObject {
  return {
    '@type': 'ImageObject',
    '@id': `${peakPageUrl}#primary-image`,
    url: imageUrl,
    contentUrl: imageUrl,
    caption,
    representativeOfPage: true,
  };
}

export function buildPeakPageStructuredData({
  peak,
  peakPageUrl,
  seoTitle,
  seoDescription,
  imageUrl,
  siteUrl = SITE_URL,
}: PeakStructuredDataInput): Record<string, unknown> {
  const latitude = peak.latitude as number;
  const longitude = peak.longitude as number;
  const ydsClass = typeof peak.ydsClass === 'string' && peak.ydsClass.length > 0 ? peak.ydsClass : null;
  const bestRoute =
    typeof peak.bestRoute === 'string' && peak.bestRoute.length > 0 ? peak.bestRoute : null;

  const additionalProperty: PropertyValue[] = [
    {
      '@type': 'PropertyValue',
      name: 'Topographic prominence',
      value: `${peak.prominence} ft`,
    },
    ...(ydsClass
      ? [
          {
            '@type': 'PropertyValue' as const,
            name: 'Yosemite Decimal System class',
            value: `Class ${ydsClass}`,
          },
        ]
      : []),
    ...(bestRoute
      ? [
          {
            '@type': 'PropertyValue' as const,
            name: 'Standard route',
            value: bestRoute,
          },
        ]
      : []),
  ];

  const mountain: Record<string, unknown> = {
    '@type': 'Mountain',
    '@id': `${peakPageUrl}#mountain`,
    name: peak.name,
    url: peakPageUrl,
    description: seoDescription,
    geo: {
      '@type': 'GeoCoordinates',
      latitude,
      longitude,
      elevation: `${peak.elevation} ft`,
    },
    additionalProperty,
  };

  const organizationRef = {
    '@type': 'Organization',
    '@id': getOrganizationId(siteUrl),
    name: ORGANIZATION_NAME,
    url: `${siteUrl.replace(/\/$/, '')}/`,
  };
  const dates = getPeakArticleDates(peak);

  // The page itself. primaryImageOfPage and breadcrumb are WebPage properties
  // (schema.org rejects primaryImageOfPage on Article).
  const webPage: Record<string, unknown> = {
    '@type': 'WebPage',
    '@id': peakPageUrl,
    url: peakPageUrl,
    name: seoTitle,
    description: seoDescription,
    inLanguage: 'en-US',
    isPartOf: { '@id': getWebSiteId(siteUrl) },
    about: { '@id': `${peakPageUrl}#mountain` },
    breadcrumb: { '@id': `${peakPageUrl}#breadcrumb` },
    ...dates,
  };

  const article: Record<string, unknown> = {
    '@type': 'Article',
    '@id': `${peakPageUrl}#article`,
    headline: seoTitle,
    description: seoDescription,
    url: peakPageUrl,
    mainEntityOfPage: { '@id': peakPageUrl },
    about: {
      '@id': `${peakPageUrl}#mountain`,
    },
    ...dates,
    // Same @id as the home page Organization, so all pages share one author/publisher.
    author: organizationRef,
    publisher: organizationRef,
  };

  const graph: Record<string, unknown>[] = [mountain, webPage, article];

  if (imageUrl && isAbsoluteHttpUrl(imageUrl)) {
    const heroImage = buildPrimaryHeroImageObject(
      peakPageUrl,
      imageUrl,
      buildPeakHeroAlt(peak.slug),
    );
    const imageRef = { '@id': heroImage['@id'] };

    article.image = imageRef;
    webPage.primaryImageOfPage = imageRef;
    graph.push(heroImage);
  }

  const breadcrumbList = {
    '@type': 'BreadcrumbList',
    '@id': `${peakPageUrl}#breadcrumb`,
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'All Peaks',
        item: `${siteUrl}/`,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: peak.name,
        item: peakPageUrl,
      },
    ],
  };

  graph.push(breadcrumbList);

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
}
