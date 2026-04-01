import ServiceCard from "./ServiceCard";

function Services() {
  const services = [
    {
      image: "src/assets/img/card-icon-web-development.webp",
      title: "Web Development",
      description:
        "Custom websites built with modern frameworks like Next.js and React for optimal performance.",
      link: "View Packages",
    },
    {
      image: "src/assets/img/card-icon-ui-ux-design.webp",
      title: "UI/UX Design",
      description:
        "Beautiful interfaces designed to convert visitors with strategic user experience flows.",
      link: "See Portfolio",
    },
    {
      image: "src/assets/img/card-icon-seo-optimization.webp",
      title: "SEO Optimization",
      description:
        "Increase your visibility with our data-driven SEO strategies.",
      link: "Get Audit",
    },
  ];

  return (
    <section id="services" className="py-12 md:py-20 bg-white dark:bg-gray-900 text-black dark:text-white">
      <div className="max-w-6xl mx-auto px-4">

        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold">Our Web Services</h2>
          <p>Professional solutions tailored to boost your online presence</p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <ServiceCard
              key={index}
              image={service.image}
              title={service.title}
              description={service.description}
              link={service.link}
            />
          ))}
        </div>

      </div>
    </section>
  );
}

export default Services;