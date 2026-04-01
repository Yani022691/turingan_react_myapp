function ServiceCard({ image, title, description, link }) {
  return (
    <div className="bg-white p-6 rounded shadow hover:shadow-lg transition bg-white dark:bg-gray-900 text-black dark:text-white">
      <img src={image} alt={title} className="mb-4" />
      <h3 className="text-xl font-bold mb-2">{title}</h3>
      <p className="text-gray-600 mb-4">{description}</p>
      <a href="#" className="text-blue-600 font-semibold">
        {link} →
      </a>
    </div>
  );
}

export default ServiceCard;