'use client'

import ProjectMotionPreview, { usePreviewPreferences } from './ProjectMotionPreview'

export default function CaseStudyDemo() {
  const { reducedMotion } = usePreviewPreferences()
  return <ProjectMotionPreview paused={reducedMotion} resumeFromGallery />
}
