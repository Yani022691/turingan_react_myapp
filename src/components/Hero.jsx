function Hero() {
  return (
    <section className="pt-36 pb-12 md:pt-44 md:pb-20 bg-white dark:bg-gray-900 text-black dark:text-white">
      <div className="max-w-6xl mx-auto px-4">

        <div className="grid grid-cols-1 gap-12 items-center lg:grid-cols-2">

          {/* IMAGE */}
          <div>
            <img
              className="rounded-xl shadow-md object-cover"
              src="src/assets/img/banner-home.webp"
              alt="people working together"
            />
          </div>

          {/* TEXT */}
          <div>
            <span className="uppercase text-blue-600 font-bold">
              about our program
            </span>

            <h2 className="text-3xl md:text-4xl font-bold my-4">
              We Deliver Innovative Solutions
            </h2>

            <p className="mb-6 text-gray-600">
              Founded in 2025, we help businesses transform their ideas into
              reality through cutting-edge technology and expert consulting
              services. Our team of 50+ professionals delivers measurable results.
            </p>

            <ul className="flex flex-col gap-4 md:flex-row">
              <li>
                <a href="#" className="bg-blue-600 text-white px-6 py-2 rounded">
                  Learn More
                </a>
              </li>
              <li>
                <a href="#" className="bg-gray-300 text-black px-6 py-2 rounded">
                  Contact Us
                </a>
              </li>
            </ul>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Hero;