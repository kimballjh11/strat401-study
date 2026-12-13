import { useEffect } from 'react'

/** Content hash of the walkthrough page, set at build time in vite.config.ts. */
declare const __WALKTHROUGH_VERSION__: string

/**
 * The site shows the full-course walkthrough page (public/401/midterm-walkthrough.html,
 * Sessions 1 to 27; the file keeps its original name), filling the window. The older 401 modules stay in the repo but are not routed.
 */
export default function App401() {
  useEffect(() => {
    document.title = 'STRAT 401 · Course Walkthrough'
  }, [])
  return (
    <iframe
      src={`./401/midterm-walkthrough.html?v=${__WALKTHROUGH_VERSION__}`}
      title="STRAT 401 Course Walkthrough"
      style={{ display: 'block', width: '100%', height: '100dvh', border: 0 }}
    />
  )
}
