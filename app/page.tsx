"use client"

import Image from "next/image"

export default function Home() {
  return (
    <main className="h-screen overflow-y-scroll snap-y snap-mandatory scroll-smooth bg-[#f6f1e8] text-[#2b2b2b]">

      {/* HEADER WITH LOGO */}
      <header className="fixed top-0 left-0 w-full flex items-center justify-center py-3 md:py-4 bg-[#f6f1e8] z-50 border-b border-[#e8dcc6]">
        <div className="relative w-[220px] h-[70px] sm:w-[280px] sm:h-[85px] md:w-[340px] md:h-[100px] lg:w-[380px] lg:h-[110px]">
          <Image
            src="/logo.png"
            alt="Scons9 Interiors Logo"
            fill
            className="object-contain"
            priority
          />
        </div>
      </header>

      {/* HERO SECTION */}
      <section className="min-h-screen snap-start flex items-center justify-center text-center px-6 sm:px-10 pt-28 md:pt-32">
        <div className="max-w-5xl space-y-6 md:space-y-10">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-light leading-tight">
            Crafting Elegant Spaces <br /> with Precision
          </h1>

          <p className="text-base sm:text-lg md:text-xl leading-relaxed max-w-3xl mx-auto text-gray-700">
            With 8 years of experience in construction and interiors,
            Scons9 Interiors delivers timeless design, quality workmanship,
            and attention to detail in every project.
          </p>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section className="min-h-screen snap-start flex items-center px-6 sm:px-12 md:px-24 border-t border-[#e8dcc6] py-16">
        <div className="max-w-6xl w-full space-y-12">
          <div className="space-y-6 max-w-3xl">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-light">
              About Us
            </h2>

            <p className="text-base sm:text-lg leading-loose text-gray-800">
              Scons9 Interiors is a trusted name in construction and
              interior solutions delivering elegant and precise work
              across residential and commercial projects.
            </p>

            <p className="text-base sm:text-lg leading-loose text-gray-700">
              We undertake customized projects tailored to client needs,
              ensuring quality, elegance, and attention to detail in every space.
            </p>
          </div>

          {/* ABOUT IMAGES SLIDER */}
          <div className="flex gap-6 sm:gap-8 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-4">
            {[
              "concrete1.jpg",
              "planning.jpg",
              "engineer.jpg",
              "concrete2.jpg",
              "workers.jpg",
            ].map((img, index) => (
              <div
                key={index}
                className="relative w-[250px] h-[200px] sm:w-[320px] sm:h-[260px] md:w-[380px] md:h-[320px] lg:w-[420px] lg:h-[360px] flex-shrink-0 snap-center rounded-xl overflow-hidden shadow-xl"
              >
                <Image
                  src={`/images/${img}`}
                  alt="Construction Work"
                  fill
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES SECTION */}
      <section className="snap-start py-20 sm:py-24 md:py-32 px-6 sm:px-12 md:px-24 border-t border-[#e8dcc6] space-y-20 md:space-y-32">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-light">
          What We Do
        </h2>

        <ServiceSection
          title="Painting"
          description="Premium interior and exterior painting solutions."
          images={["painting1.jpg","painting2.jpg","painting3.jpg"]}
        />

        <ServiceSection
          title="False Ceiling"
          description="Modern and stylish ceiling designs for homes and offices."
          images={["falseceiling1.jpg","falseceiling2.jpg","falseceiling3.jpg"]}
        />

        <ServiceSection
          title="Interior Furnitures"
          description="Custom-designed furniture crafted for elegance and durability."
          images={["interiorfurnitures1.jpg","interiorfurnitures2.jpg","interiorfurnitures3.jpg"]}
        />

        <ServiceSection
          title="Wardrobes"
          description="Functional and aesthetic wardrobe solutions."
          images={["wardrobes1.jpg","wardrobes2.jpg","wardrobes3.jpg"]}
        />

        <ServiceSection
          title="Glass Work"
          description="Exterior glass works enhancing modern architectural appeal."
          images={["glasswork1.jpg","glasswork2.jpg","glasswork3.jpg"]}
        />
      </section>

                {/* PROJECTS SECTION WITH IMAGES */}
      <section className="snap-start py-20 sm:py-24 md:py-32 px-6 sm:px-12 md:px-24 border-t border-[#e8dcc6] space-y-16">
        
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-light">
          Our Successfully Completed Projects
        </h2>

        <div className="grid md:grid-cols-2 gap-12">

          {/* Rohan Upavan */}
          <div className="space-y-6">
            <div className="relative w-full h-[250px] sm:h-[320px] md:h-[350px] rounded-xl overflow-hidden shadow-xl">
              <Image
                src="/images/projects/rohan.jpg"
                alt="Rohan Upavan Bengaluru"
                fill
                className="object-cover hover:scale-105 transition duration-700"
              />
            </div>
            <div>
              <h3 className="text-xl sm:text-2xl font-medium">
                Rohan Upavan
              </h3>
              <p className="text-gray-700">Bengaluru</p>
            </div>
          </div>

          {/* Bosch */}
          <div className="space-y-6">
            <div className="relative w-full h-[250px] sm:h-[320px] md:h-[350px] rounded-xl overflow-hidden shadow-xl">
              <Image
                src="/images/projects/bosch.jpg"
                alt="Bosch Adugudi Bengaluru"
                fill
                className="object-cover hover:scale-105 transition duration-700"
              />
            </div>
            <div>
              <h3 className="text-xl sm:text-2xl font-medium">
                Bosch
              </h3>
              <p className="text-gray-700">Adugudi, Bengaluru</p>
            </div>
          </div>

          {/* NPCI */}
          <div className="space-y-6">
            <div className="relative w-full h-[250px] sm:h-[320px] md:h-[350px] rounded-xl overflow-hidden shadow-xl">
              <Image
                src="/images/projects/npci.jpg"
                alt="NPCI Hyderabad"
                fill
                className="object-cover hover:scale-105 transition duration-700"
              />
            </div>
            <div>
              <h3 className="text-xl sm:text-2xl font-medium">
                NPCI
              </h3>
              <p className="text-gray-700">Hyderabad</p>
            </div>
          </div>

          {/* Lansum Eldorado */}
          <div className="space-y-6">
            <div className="relative w-full h-[250px] sm:h-[320px] md:h-[350px] rounded-xl overflow-hidden shadow-xl">
              <Image
                src="/images/projects/LansumEldorado.jpg"
                alt="Lansum Eldorado Hyderabad"
                fill
                className="object-cover hover:scale-105 transition duration-700"
              />
            </div>
            <div>
              <h3 className="text-xl sm:text-2xl font-medium">
                Lansum Eldorado
              </h3>
              <p className="text-gray-700">Hyderabad</p>
            </div>
          </div>

          {/* Jyoti Pinnacle */}
          <div className="space-y-6 md:col-span-2">
            <div className="relative w-full h-[250px] sm:h-[320px] md:h-[400px] rounded-xl overflow-hidden shadow-xl">
              <Image
                src="/images/projects/JyotiPinnacle.jpg"
                alt="Jyoti Pinnacle Hyderabad"
                fill
                className="object-cover hover:scale-105 transition duration-700"
              />
            </div>
            <div>
              <h3 className="text-xl sm:text-2xl font-medium">
                Jyoti Pinnacle
              </h3>
              <p className="text-gray-700">Hyderabad</p>
            </div>
          </div>

        </div>
      </section>
      {/* CONTACT SECTION */}
<section className="min-h-screen snap-start flex items-center px-6 sm:px-12 md:px-24 border-t border-[#e8dcc6] py-20">
  <div className="max-w-3xl space-y-10">
    <h2 className="text-2xl sm:text-3xl md:text-4xl font-light">
      Contact Us
    </h2>

    <p className="text-base sm:text-lg leading-relaxed text-gray-800">
      Ready to transform your space? Let’s build something timeless together.
    </p>

    <div className="space-y-5 text-base sm:text-lg">

      {/* WhatsApp */}
      <a
        href="https://wa.me/918106444207"
        target="_blank"
        rel="noopener noreferrer"
        className="block hover:underline"
      >
        📱 WhatsApp: +91 81064 44207
      </a>

      {/* Instagram */}
      <a
        href="https://www.instagram.com/scons9interiors"
        target="_blank"
        rel="noopener noreferrer"
        className="block hover:underline"
      >
        📸 Instagram: @scons9interiors
      </a>

      {/* Optional Email (you can replace if needed) */}
      <a
  href="mailto:scons9interiors@gmail.com"
  className="block hover:underline"
>
  ✉ Email: scons9interiors@gmail.com
</a>

    </div>

    <a
      href="https://wa.me/918106444207"
      target="_blank"
      rel="noopener noreferrer"
    >
      <button className="mt-6 px-8 py-3 sm:px-10 sm:py-4 border border-black hover:bg-black hover:text-white transition duration-300">
        Get a Quote
      </button>
    </a>
  </div>
</section>

    </main>
  )
}


/* REUSABLE SERVICE COMPONENT */
function ServiceSection({
  title,
  description,
  images,
}: {
  title: string
  description: string
  images: string[]
}) {
  return (
    <div className="space-y-8">
      <div className="space-y-3">
        <h3 className="text-xl sm:text-2xl md:text-3xl font-medium">
          {title}
        </h3>
        <p className="text-base sm:text-lg text-gray-700 max-w-3xl leading-relaxed">
          {description}
        </p>
      </div>

      <div className="flex gap-6 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-4">
        {images.map((img, i) => (
          <div
            key={i}
            className="relative w-[250px] h-[190px] sm:w-[320px] sm:h-[240px] md:w-[360px] md:h-[270px] lg:w-[400px] lg:h-[300px] flex-shrink-0 snap-center rounded-xl overflow-hidden shadow-lg"
          >
            <Image
              src={`/images/${img}`}
              alt={title}
              fill
              className="object-cover hover:scale-105 transition duration-500"
            />
          </div>
        ))}
      </div>
    </div>
  )
}
