import { createFileRoute, redirect } from '@tanstack/react-router'

export const Route = createFileRoute('/lumina-preview')({
  beforeLoad: () => {
    throw redirect({ to: '/' })
  },
})
