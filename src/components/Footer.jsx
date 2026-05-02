export default function Footer() {
  return (
    <footer className="bg-navy pt-20 pb-10 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">
          
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-1 mb-6">
              <span className="text-2xl font-bold text-white">Terra</span>
              <span className="text-2xl font-bold text-teal">Book</span>
            </div>
            <p className="text-gray-400 max-w-sm mb-6">
              Book Smarter. Host Better. <br />
              The all-in-one platform for modern property hosts and managers.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-white font-semibold mb-6">Product</h4>
            <ul className="space-y-4">
              {['Features', 'Pricing', 'Integrations', 'Changelog'].map((link) => (
                <li key={link}>
                  <a href="#" className="text-gray-400 hover:text-teal transition-colors">{link}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-6">Company</h4>
            <ul className="space-y-4">
              {['About Us', 'Careers', 'Blog', 'Contact'].map((link) => (
                <li key={link}>
                  <a href="#" className="text-gray-400 hover:text-teal transition-colors">{link}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-6">Legal</h4>
            <ul className="space-y-4">
              {['Privacy Policy', 'Terms of Service', 'Cookie Policy'].map((link) => (
                <li key={link}>
                  <a href="#" className="text-gray-400 hover:text-teal transition-colors">{link}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <p className="text-gray-500 text-sm">
            © 2025 TerraBook. All rights reserved.
          </p>
          <p className="text-gray-500 text-sm">
            Built by <a href="https://yashkumar.netlify.app" target="_blank" rel="noopener noreferrer" className="hover:text-teal transition-colors">Yash Kumar</a>
          </p>
        </div>
      </div>
    </footer>
  );
}
