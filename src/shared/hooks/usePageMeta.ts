import { useEffect } from 'react'

interface PageMeta {
  title: string
  description: string
}

const DEFAULT_TITLE = 'Coderz — The only platform powered by advanced AI'

function upsertMeta(name: string, content: string) {
  let element = document.querySelector(`meta[name="${name}"]`)
  if (!element) {
    element = document.createElement('meta')
    element.setAttribute('name', name)
    document.head.appendChild(element)
  }
  element.setAttribute('content', content)
}

export function usePageMeta({ title, description }: PageMeta) {
  useEffect(() => {
    const previousTitle = document.title
    const previousDescription =
      document.querySelector('meta[name="description"]')?.getAttribute('content') ?? ''

    document.title = title
    upsertMeta('description', description)

    return () => {
      document.title = previousTitle || DEFAULT_TITLE
      if (previousDescription) {
        upsertMeta('description', previousDescription)
      }
    }
  }, [title, description])
}
