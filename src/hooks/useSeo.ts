import { useEffect } from 'react'

interface SeoInput {
  title: string
  description?: string
  image?: string
  type?: string
  jsonLd?: Record<string, unknown> | Record<string, unknown>[]
}

const setMeta = (attr: 'name' | 'property', key: string, content: string) => {
  let tag = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`)
  if (!tag) {
    tag = document.createElement('meta')
    tag.setAttribute(attr, key)
    document.head.appendChild(tag)
  }
  tag.setAttribute('content', content)
}

export const useSeo = ({ title, description, image, type = 'website', jsonLd }: SeoInput) => {
  useEffect(() => {
    document.title = title
    if (description) {
      setMeta('name', 'description', description)
      setMeta('property', 'og:description', description)
    }
    setMeta('property', 'og:title', title)
    setMeta('property', 'og:type', type)
    if (image) setMeta('property', 'og:image', image)

    const id = 'page-jsonld'
    document.getElementById(id)?.remove()
    if (jsonLd) {
      const script = document.createElement('script')
      script.type = 'application/ld+json'
      script.id = id
      script.textContent = JSON.stringify(jsonLd)
      document.head.appendChild(script)
    }
    return () => {
      document.getElementById('page-jsonld')?.remove()
    }
  }, [title, description, image, type, jsonLd])
}
