import { useEffect } from 'react'
import { useParams } from 'react-router-dom'
import giftData from '@/lib/giftData'
import GiftClient from '@/components/GiftClient'
import NotFound from '@/pages/NotFound'

interface GiftPageProps {
  defaultId?: string
}

export default function GiftPage({ defaultId }: GiftPageProps) {
  const { id } = useParams<{ id: string }>()
  const resolvedId = (id || defaultId || 'ahmed').toLowerCase()
  const data = giftData[resolvedId] || (!id ? giftData.ahmed || giftData.aya : undefined)

  useEffect(() => {
    if (data) {
      document.title = id ? `Happy Birthday ${data.name}! 🎂` : 'Happy Birthday Ahmed! 🎂'
    }
  }, [data, id])

  if (!data) {
    return <NotFound />
  }

  return <GiftClient data={data} />
}
