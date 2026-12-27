import { createFileRoute } from '@tanstack/react-router'
import BawainSection from '../components/BawainSection'
import Footer from '../components/Footer'

export const Route = createFileRoute('/bawain')({
  component: BawainPage,
  head: () => ({
    meta: [
      {
        title: 'Bawain - Got Space. Get Paid. | Lumina Kreasi Technology',
      },
      {
        name: 'description',
        content: 'Bawain connects travelers with spare luggage space to people who need to send items across the world. Turn your unused luggage capacity into income.',
      },
    ],
  }),
})

function BawainPage() {
  return (
    <div className="min-h-screen bg-zinc-50 pt-20">
      <BawainSection />
      <Footer />
    </div>
  )
}

