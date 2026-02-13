interface ArticleSchemaProps {
  headline: string
  description: string
  author?: string
  publishedDate?: string
  modifiedDate?: string
  image?: string
}

const ArticleSchema: React.FC<ArticleSchemaProps> = ({
  headline,
  description,
  author = 'Old Aberdeen: The Pilgrimage of Wisdom',
  publishedDate,
  modifiedDate,
  image = '/og-image-default.jpg',
}) => {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'NewsArticle',
    headline,
    description,
    image: image ? [image] : [],
    author: {
      '@type': 'Organization',
      name: author,
    },
    ...(publishedDate && { datePublished: publishedDate }),
    ...(modifiedDate && { dateModified: modifiedDate }),
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      suppressHydrationWarning
    />
  )
}

export default ArticleSchema
