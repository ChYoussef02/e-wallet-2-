
const Footer = () => {
    return (
      <footer className="bg-purple-900 text-white px-6 py-10 mt-20">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
          {/* Brand */}
          <div>
            <h3 className="text-xl font-bold mb-2">E-Wallet</h3>
            <p className="text-sm text-gray-400">
              Simplifying your financial life. Secure, fast, and easy to use.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-lg font-semibold mb-2">Quick Links</h4>
            <ul className="space-y-1 text-sm text-gray-400">
              <li><a href="#features" className="hover:text-white">Features</a></li>
              <li><a href="#testimonials" className="hover:text-white">Testimonials</a></li>
              <li><a href="#faq" className="hover:text-white">FAQ</a></li>
              <li><a href="#contact" className="hover:text-white">Contact</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-semibold mb-2">Contact Us</h4>
            <p className="text-sm text-gray-400">support@ewallet.com</p>
            <p className="text-sm text-gray-400 mt-1">+1 234 567 890</p>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-10 pt-4 text-sm text-gray-500 text-center">
          © {new Date().getFullYear()} E-Wallet. All rights reserved.
        </div>
      </footer>
    );
  };

  export default Footer;
