import { createFileRoute } from '@tanstack/react-router'
import App from '../App'

export const Route = createFileRoute('/')({
  component: App,
  head: () => ({
    meta: [
      { title: 'Lumina Kreasi Technology, Engineering partner' },
      {
        name: 'description',
        content: 'Lumina Kreasi Technology builds backends, data platforms, and AI systems for teams across Indonesia.',
      },
    ],
  }),
})

