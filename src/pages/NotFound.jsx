import Button from '../components/Button'

export default function NotFound() {
  return (
    <>
      <title>Page not found | The Zyro Digital Studio</title>
      <meta name="robots" content="noindex" />
      <section className="relative grid min-h-screen place-items-center overflow-hidden px-5 text-center">
        <div className="bg-dots pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]" />
        <div className="relative">
          <p className="font-display text-[8rem] font-bold leading-none text-ink sm:text-[12rem]">
            4<span className="text-brand">0</span>4
          </p>
          <h1 className="mt-2 text-2xl font-bold sm:text-4xl">This page took a wrong turn.</h1>
          <p className="mx-auto mt-3 max-w-md text-muted">
            The page you are looking for does not exist or has moved. Let's get you back on track.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Button to="/">Back to home</Button>
            <Button to="/contact" variant="outline">Contact us</Button>
          </div>
        </div>
      </section>
    </>
  )
}
