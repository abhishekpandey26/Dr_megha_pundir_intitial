import React from 'react';
import { Helmet } from 'react-helmet-async';
import { useLocation } from 'react-router-dom';
import {
  SITE_URL,
  SITE_NAME,
  DEFAULT_OG_IMAGE,
  buildPageSchemaGraph,
  type BreadcrumbItem,
  type SchemaFaqItem,
  type MedicalProcedureInput,
  type MedicalConditionInput,
} from '../utils/schema';

interface SEOProps {
  title: string;
  description?: string;
  image?: string;
  imageAlt?: string;
  url?: string;
  appendBrand?: boolean;
  type?: 'website' | 'article';
  pageType?: 'WebPage' | 'MedicalWebPage' | 'AboutPage' | 'CollectionPage' | 'FAQPage';
  noIndex?: boolean;
  breadcrumbs?: BreadcrumbItem[];
  faqs?: SchemaFaqItem[];
  procedures?: MedicalProcedureInput[];
  conditions?: MedicalConditionInput[];
  speakableSelectors?: string[];
  articleData?: {
    publishedTime?: string;
    author?: string;
    section?: string;
  };
}

export const SEO: React.FC<SEOProps> = ({
  title,
  description,
  image,
  imageAlt,
  url,
  appendBrand = true,
  type = 'website',
  pageType = 'MedicalWebPage',
  noIndex = false,
  breadcrumbs,
  faqs,
  procedures,
  conditions,
  speakableSelectors,
  articleData,
}) => {
  const location = useLocation();
  const fullTitle =
    !appendBrand || title.toLowerCase().includes('derm elixir') || title.toLowerCase().includes('dermelixir')
      ? title
      : `${title} | Derm Elixir`;

  const defaultDesc =
    'Derm Elixir by Dr. Megha Pundir Singh (MBBS, MD — Skin & V.D.) in Varanasi. Evidence-based dermatology, hair restoration, US-FDA approved lasers, and aesthetic care.';
  const finalDescription = description || defaultDesc;
  const finalImage = image
    ? image.startsWith('http')
      ? image
      : `${SITE_URL}${image.startsWith('/') ? image : `/${image}`}`
    : DEFAULT_OG_IMAGE;
  const finalImageAlt = imageAlt || `${title} — Derm Elixir Skin, Hair & Laser Clinic, Varanasi`;

  const normalizedPath = location.pathname === '/' ? '' : location.pathname.replace(/\/+$/, '');
  const canonicalUrl = (url || `${SITE_URL}${normalizedPath}`).split('#')[0];

  const schemaGraph = !noIndex
    ? buildPageSchemaGraph({
        url: canonicalUrl,
        title: fullTitle,
        description: finalDescription,
        pageType: type === 'article' ? 'WebPage' : pageType,
        breadcrumbs,
        faqs,
        procedures,
        conditions,
        speakableSelectors,
        blogPosting:
          type === 'article'
            ? {
                headline: title,
                description: finalDescription,
                image: finalImage,
                authorName: articleData?.author,
                datePublished: articleData?.publishedTime,
                section: articleData?.section,
              }
            : undefined,
      })
    : null;

  return (
    <Helmet>
      <html lang="en-IN" />
      <title>{fullTitle}</title>
      <meta name="description" content={finalDescription} />
      <meta name="robots" content={noIndex ? 'noindex, nofollow' : 'index, follow, max-image-preview:large'} />
      <link rel="canonical" href={canonicalUrl} />

      {/* Open Graph / Facebook */}
      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:locale" content="en_IN" />
      <meta property="og:type" content={type} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={finalDescription} />
      <meta property="og:image" content={finalImage} />
      <meta property="og:image:alt" content={finalImageAlt} />

      {/* Article Specific Open Graph */}
      {type === 'article' && articleData?.publishedTime && (
        <meta property="article:published_time" content={articleData.publishedTime} />
      )}
      {type === 'article' && articleData?.author && (
        <meta property="article:author" content={articleData.author} />
      )}
      {type === 'article' && articleData?.section && (
        <meta property="article:section" content={articleData.section} />
      )}

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:url" content={canonicalUrl} />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={finalDescription} />
      <meta name="twitter:image" content={finalImage} />
      <meta name="twitter:image:alt" content={finalImageAlt} />

      {/* Unified Schema.org @graph */}
      {schemaGraph && (
        <script type="application/ld+json">{JSON.stringify(schemaGraph)}</script>
      )}
    </Helmet>
  );
};
