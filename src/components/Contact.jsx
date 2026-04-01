function Contact() {
  return (
    <section id="contact" className="py-12 md:py-20 bg-gray-100 bg-white dark:bg-gray-900 text-black dark:text-white">
      <div className="max-w-6xl mx-auto px-4 ">

        <h2 className="text-3xl font-bold text-center mb-10">
          Get In Touch
        </h2>

        <div className="flex flex-col md:flex-row gap-8 ">

          {/* LEFT */}
          <div className="bg-white p-6 rounded-xl shadow w-full md:w-1/2 dark:bg-gray-900 text-black dark:text-white">

            <h5 className="font-bold mb-6">Our Office</h5>

            {/* Address */}
            <div className="flex gap-3 mb-4">
              <span>📍</span>
              <div>
                <h6 className="font-semibold">Address</h6>
                <p className="text-sm text-gray-600">123 Business Avenue</p>
                <p className="text-sm text-gray-600">San Francisco, CA 94107</p>
              </div>
            </div>

            {/* Phone */}
            <div className="flex gap-3 mb-4">
              <span>📞</span>
              <div>
                <h6 className="font-semibold">Phone</h6>
                <p className="text-sm text-gray-600">+1 (555) 123-4567</p>
              </div>
            </div>

            {/* Email */}
            <div className="flex gap-3 mb-6">
              <span>✉️</span>
              <div>
                <h6 className="font-semibold">Email</h6>
                <p className="text-sm text-gray-600">hello@myapp.com</p>
              </div>
            </div>

            {/* Business Hours */}
            <h6 className="font-semibold mb-2">Business Hours</h6>

            <div className="flex justify-between text-sm text-gray-600">
              <span>Monday - Friday</span>
              <span>9:00 AM - 2:00 PM</span>
            </div>

            <div className="flex justify-between text-sm text-gray-600">
              <span>Saturday</span>
              <span>10:00 AM - 2:00 PM</span>
            </div>

            <div className="flex justify-between text-sm text-gray-600">
              <span>Sunday</span>
              <span>Closed</span>
            </div>

          </div>

          {/* RIGHT FORM */}
          <form className="bg-white p-6 rounded-xl shadow w-full md:w-1/2 dark:bg-gray-900 text-black dark:text-white">

            <div className="mb-4">
              <label className="block text-sm mb-1">Full Name</label>
              <input
                type="text"
                className="w-full p-2 border rounded"
              />
            </div>

            <div className="mb-4 ">
              <label className="block text-sm mb-1">Email Address</label>
              <input
                type="text"
                className="w-full p-2 border rounded"
              />
            </div>

            <div className="mb-4">
              <label className="block text-sm mb-1 ">Message</label>
              <textarea
                rows="4"
                className="w-full p-2 border rounded "
              ></textarea>
            </div>

            <button className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition">
              Send Message
            </button>

          </form>

        </div>

      </div>
    </section>
  );
}

export default Contact;