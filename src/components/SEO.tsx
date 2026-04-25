//Ce composant gère tout le SEO de chaque page automatiquement — title, description, Open Graph (partage réseaux sociaux), données structurées JSON-LD.
//Et ça génère automatiquement toutes les balises <head> nécessaires pour Google et les réseaux sociaux.

import { Helmet } from 'react-helmet-async'

interface SEOProps {
  title?: string | null
  description: string
  canonical: string
  ogImage?: string
  schema?: object
  breadcrumb?: object
}

const siteUrl = 'https://www.mon-domaine.fr'
const siteName = 'Mon Site'

const SEO = ({ title, description, canonical, ogImage = '/og-image.jpg', schema, breadcrumb }: SEOProps) => {
  const fullTitle = title ? `${title} – ${siteName}` : siteName

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={`${siteUrl}${canonical}`} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content="website" />
      <meta property="og:url" content={`${siteUrl}${canonical}`} />
      <meta property="og:image" content={`${siteUrl}${ogImage}`} />
      <meta property="og:locale" content="fr_FR" />
      <meta property="og:site_name" content={siteName} />
      <meta name="twitter:card" content="summary_large_image" />
      {schema && <script type="application/ld+json">{JSON.stringify(schema)}</script>}
      {breadcrumb && <script type="application/ld+json">{JSON.stringify(breadcrumb)}</script>}
    </Helmet>
  )
}

export default SEO