import { Suspense } from 'react'
import { Routes, Route, useParams, Navigate } from 'react-router-dom'
import Index from './shell/Index'
import Viewer from './shell/Viewer'
import Site from './site/Site'
import { bySlug } from './registry'

function StyleRoute() {
  const { slug } = useParams()
  const entry = bySlug(slug)
  if (!entry) return <Navigate to="/prototypes" replace />
  return (
    <Viewer entry={entry}>
      <Suspense fallback={null}>
        <entry.Component />
      </Suspense>
    </Viewer>
  )
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Site />} />
      <Route path="/prototypes" element={<Index />} />
      <Route path="/s/:slug" element={<StyleRoute />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
