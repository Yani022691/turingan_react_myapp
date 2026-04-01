function Footer() {
  return (
    <footer className="pt-12 bg-gray-800 text-white">
      <div className="max-w-6xl mx-auto px-4">

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 border-b border-white/20 pb-8">

          {/* LOGO */}
          <div>
            <div className="flex items-center gap-2">
              <img
                className="size-8"
                src="src/assets/img/apple-touch-icon.webp"
                alt="logo"
              />
              <span className="text-xl font-bold">MyApp</span>
            </div>

            <p className="mt-4 text-white/70">
              We create digital experiences that help businesses grow.
            </p>
          </div>

          {/* LINKS */}
          <div>
            <h5 className="font-bold mb-3">Quick Links</h5>
            <ul className="space-y-2">
              <li><a href="#home">Home</a></li>
              <li><a href="#about">About</a></li>
              <li><a href="#services">Services</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>

          {/* SERVICES */}
          <div>
            <h5 className="font-bold mb-3">Services</h5>
            <ul className="space-y-2">
              <li>Web Development</li>
              <li>UI/UX Design</li>
              <li>SEO Optimization</li>
            </ul>
          </div>

          {/* CONTACT */}
          <div>
            <h5 className="font-bold mb-3">Contact</h5>
            <p>📍 123 Business Avenue</p>
            <p>📞 +1 (555) 123-4567</p>
            <p>✉ hello@myapp.com</p>
          </div>

        </div>

        {/* BOTTOM */}
        <div className="flex flex-col md:flex-row justify-between items-center py-6 text-white/70">
          <small>© 2025 MyApp. All rights reserved.</small>

          <div className="flex gap-4 mt-4 md:mt-0">
            <span>🌐</span>
            <span>🐦</span>
            <span>📸</span>
            <span>💼</span>
          </div>
        </div>

      </div>
    </footer>
  );
}

export default Footer;