import { Button } from '../components/Button'

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[80vh] max-w-3xl flex-col items-start justify-center px-6 pt-32 sm:px-10">
      <p className="eyebrow">404</p>
      <h1 className="font-display mt-4 text-7xl">This page wandered off.</h1>
      <div className="mt-10"><Button to="/">Back home</Button></div>
    </section>
  )
}
