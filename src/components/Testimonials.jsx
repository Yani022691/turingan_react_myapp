import { useState } from "react";

function Testimonials() {
  const [index, setIndex] = useState(0);

  const testimonials = [
    {
      image: "src/assets/img/testimonials-1.webp",
      text: "The team delivered our project ahead of schedule with exceptional quality.",
      name: "Sarah Johnson",
      role: "Marketing Director",
    },
    {
      image: "src/assets/img/testimonials-2.webp",
      text: "Their attention to detail was impressive. They became true partners.",
      name: "Michael Chen",
      role: "CEO",
    },
    {
      image: "src/assets/img/testimonials-3.webp",
      text: "Their SEO strategy tripled our traffic in 6 months.",
      name: "Emma Rodriguez",
      role: "CMO",
    },
  ];

  const nextSlide = () => {
    setIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevSlide = () => {
    setIndex((prev) =>
      prev === 0 ? testimonials.length - 1 : prev - 1
    );
  };

  const current = testimonials[index];

  return (
    <section className="py-12 md:py-20 bg-gray-100 bg-white dark:bg-gray-900 text-black dark:text-white">
      <div className="max-w-3xl mx-auto px-4 text-center">

        <h2 className="text-3xl font-bold mb-8">Client Testimonials</h2>

        <div className="bg-white p-6 rounded shadow bg-white dark:bg-gray-900 text-black dark:text-white">
          <img
            src={current.image}
            alt={current.name}
            className="mx-auto mb-4 rounded-full w-20 h-20"
          />

          <p className="mb-4 text-gray-600">"{current.text}"</p>

          <h6 className="font-bold">{current.name}</h6>
          <small className="text-gray-500">{current.role}</small>
        </div>

        {/* CONTROLS */}
        <div className="flex justify-center gap-4 mt-6">
          <button
            onClick={prevSlide}
            className="px-4 py-2 bg-gray-300 rounded"
          >
            Prev
          </button>

          <button
            onClick={nextSlide}
            className="px-4 py-2 bg-blue-600 text-white rounded"
          >
            Next
          </button>
        </div>

      </div>
    </section>
  );
}

export default Testimonials;