function About() {
  return (
    <section id="about" className="py-12 md:py-20 bg-white dark:bg-gray-900 text-black dark:text-white">
      <div className="max-w-6xl mx-auto px-4">

        <div className="grid grid-cols-1 gap-12 items-center lg:grid-cols-2">

          {/* IMAGE */}
          <img
            className="rounded-xl shadow-md object-cover"
            src="src/assets/img/about-home.webp"
            alt="about"
          />

          {/* TEXT */}
          <div>
            <h2 className="text-3xl font-bold mb-4">About Our Company</h2>

            <p className="mb-6 text-gray-600">
              Founded in 2025, we help businesses transform their ideas into
              reality through cutting-edge technology and expert consulting
              services. Our team delivers measurable results.
            </p>

            {/* LIST */}
            <ul className="space-y-4">

              <li className="flex items-center gap-3">
                <span className="text-blue-600">✔</span>
                <p>10+ years combined industry experience</p>
              </li>

              <li className="flex items-center gap-3">
                <span className="text-blue-600">✔</span>
                <p>50+ successful projects delivered</p>
              </li>

              <li className="flex items-center gap-3">
                <span className="text-blue-600">✔</span>
                <p>Client-focused approach with 24/7 support</p>
              </li>

            </ul>

            <a
              href="#"
              className="inline-block mt-6 bg-blue-600 text-white px-6 py-2 rounded"
            >
              Learn more About Us
            </a>
          </div>

        </div>
      </div>
    </section>
  );
}

export default About;