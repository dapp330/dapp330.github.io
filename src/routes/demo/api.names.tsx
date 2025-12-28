import { createFileRoute } from '@tanstack/react-router'

// Client-only route - server features removed for browser compatibility
export const Route = createFileRoute('/demo/api/names')({
  component: () => {
    const names = ['Alice', 'Bob', 'Charlie']
    return (
      <div className="p-8 text-white">
        <h1 className="text-2xl mb-4">Names API Demo</h1>
        <ul>
          {names.map((name, i) => (
            <li key={i}>{name}</li>
          ))}
        </ul>
      </div>
    )
  },
})
