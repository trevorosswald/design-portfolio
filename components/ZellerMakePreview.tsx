import Image from 'next/image'

const previews = {
  clear: { file: 'detail-clear', suffix: '', width: 4320, height: 3024, alt: 'Zeller Make desktop canvas with a lilac shoe and the editing panel collapsed' },
  mobileSilhouette: { file: 'mobile-silhouette', suffix: '@3x', width: 1170, height: 2532, alt: 'Mobile silhouette editing with the shoe above compact shaping controls' },
  mobileTop: { file: 'mobile-top', suffix: '@3x', width: 1170, height: 2532, alt: 'Mobile top-down editing with width and length controls' },
  mobileColor: { file: 'mobile-color', suffix: '@3x', width: 1170, height: 2532, alt: 'Mobile color exploration showing a lilac shoe' },
  top: { file: 'detail-top', suffix: '', width: 4320, height: 3024, alt: 'Top-down shaping view with forefoot-width handles and matching sliders' },
  collar: { file: 'detail-collar', suffix: '', width: 4320, height: 3024, alt: 'Collar editing view with a focused floating panel and fixed tool rail' },
  color: { file: 'detail-color', suffix: '', width: 4320, height: 3024, alt: 'Lilac shoe in the delivered canvas with color choices and a three-dimensional view' },
  desktop: { file: 'canvas', suffix: '@3x', width: 4320, height: 3024, alt: 'Zeller Make canvas with a three-dimensional shoe and silhouette editing controls' },
  mobile: { file: 'mobile', suffix: '', width: 390, height: 844, alt: 'Zeller Make canvas with mobile shoe-design controls' },
  demo: { file: 'demo', suffix: '', width: 2400, height: 1680, alt: 'Zeller Make canvas showing the shoe and last in side view with silhouette controls' },
}

export default function ZellerMakePreview({ sizes = '(max-width: 639px) calc(100vw - 48px), 540px', priority = false, variant = 'desktop' }: { sizes?: string; priority?: boolean; variant?: keyof typeof previews }) {
  const preview = previews[variant]
  return <div className="zeller-preview">
    {(['light', 'dark'] as const).map(theme => <Image key={theme} className={`zeller-${theme}`} src={`/work/zeller-make/${preview.file}-${theme}${preview.suffix}.png`} width={preview.width} height={preview.height} alt={preview.alt} sizes={sizes} unoptimized priority={priority} />)}
  </div>
}
