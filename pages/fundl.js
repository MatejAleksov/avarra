import Head from 'next/head'
import Header from '../components/Header'

const testimonial = 'Avarra is literally the best agency I’ve worked with for software and hardware development. They took my idea and turned it into a clean, high-performing product that actually exceeded expectations. The whole team was super easy to work with, always on point, and crazy good at solving problems fast. Communication was smooth, deadlines were hit, and the final result was straight fire. Highly recommend.'

export default function Fundl() {
  return (
    <>
      <Head>
        <title>Fundl | Avarra</title>
        <meta
          name="description"
          content="Avarra case study for Fundl."
        />
      </Head>

      <div className="min-h-screen bg-white text-black">
        <Header theme="light" />

        <main className="overflow-hidden">
          <section className="mx-auto max-w-6xl px-5 pt-24 text-center sm:px-10 md:pt-32 lg:px-16">
            <h1 className="text-[clamp(3.5rem,8vw,6.25rem)] font-extrabold uppercase leading-none tracking-normal">
              Fundl
            </h1>

            <img
              src="/fundl1.png"
              alt="Fundl campaign visual"
              className="mx-auto mt-16 aspect-square w-full max-w-[500px] object-cover"
            />
          </section>

          <section className="mx-auto max-w-4xl px-5 py-16 text-center sm:px-10 md:py-20">
            <p className="text-[clamp(1.55rem,3vw,2.35rem)] font-medium leading-[1.12] tracking-normal">
              {testimonial}
            </p>
          </section>

          <section className="mx-auto max-w-7xl px-5 sm:px-10 lg:px-16">
            <img
              src="/fundl2.png"
              alt="Fundl wide campaign banner"
              className="mx-auto aspect-[2.8/1] w-full object-cover"
            />
          </section>

          <section className="mx-auto max-w-4xl px-5 py-16 text-center sm:px-10 md:py-20">
            <p className="text-[clamp(1.55rem,3vw,2.35rem)] font-medium leading-[1.12] tracking-normal">
              {testimonial}
            </p>
          </section>

          <section className="mx-auto max-w-7xl px-5 sm:px-10 lg:px-16">
            <img
              src="/fundl3.png"
              alt="Fundl before and after website presentation"
              className="mx-auto w-full"
            />
          </section>

          <section id="proposal" className="px-5 py-32 text-center sm:px-10 md:py-44 lg:px-16">
            <a
              href="mailto:hello@avarra.dev"
              className="text-[clamp(3rem,8vw,6.25rem)] font-extrabold leading-none tracking-normal transition hover:text-black/55"
            >
              hello@avarra.dev
            </a>
          </section>
        </main>
      </div>
    </>
  )
}
