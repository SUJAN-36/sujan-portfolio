export default function BackgroundTexture() {
  return (
    <div aria-hidden="true" className="hero-light pointer-events-none absolute inset-0 -z-10">
      <div className="absolute inset-0 bg-[url('./assets/grain.svg')] opacity-[0.035]" />
    </div>
  )
}
