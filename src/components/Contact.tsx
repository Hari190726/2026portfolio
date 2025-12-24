import { Mail, Phone, Github, ExternalLink, MapPin } from 'lucide-react';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

const Contact = () => {
  const { elementRef, isVisible } = useIntersectionObserver();

  const contactInfo = [
    {
      icon: Mail,
      label: 'Email',
      value: 'hp138644@gmail.com',
      href: 'mailto:hp138644@gmail.com',
      color: 'from-blue-500 to-blue-600'
    },
    {
      icon: Phone,
      label: 'Phone',
      value: '+91-7598948804',
      href: 'tel:+917598948804',
      color: 'from-green-500 to-green-600'
    },
    {
      icon: Github,
      label: 'GitHub',
      value: 'Hari190726',
      href: 'https://github.com/Hari190726',
      color: 'from-gray-700 to-gray-800'
    },
    {
      icon: ExternalLink,
      label: 'Portfolio',
      value: 'portfoliohp1907.netlify.app',
      href: 'https://portfoliohp1907.netlify.app/',
      color: 'from-cyan-500 to-cyan-600'
    }
  ];

  return (
    <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div
          ref={elementRef}
          className={`transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-center mb-4 text-gray-900">
            Get In Touch
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-cyan-600 mx-auto mb-6 rounded-full"></div>
          <p className="text-center text-gray-600 mb-12 text-lg max-w-2xl mx-auto">
            I'm always open to discussing new projects, creative ideas, or opportunities to be part of your visions.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
            {contactInfo.map((contact, index) => (
              <a
                key={index}
                href={contact.href}
                target={contact.href.startsWith('http') ? '_blank' : undefined}
                rel={contact.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                className={`group bg-white rounded-2xl shadow-lg p-6 hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 ${
                  isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="flex items-center gap-4">
                  <div className={`p-4 bg-gradient-to-r ${contact.color} rounded-lg group-hover:scale-110 transition-transform duration-300`}>
                    <contact.icon className="text-white" size={24} />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 mb-1">{contact.label}</p>
                    <p className="text-lg font-semibold text-gray-900 group-hover:text-blue-600 transition-colors duration-300">
                      {contact.value}
                    </p>
                  </div>
                </div>
              </a>
            ))}
          </div>

          <div className="bg-gradient-to-r from-blue-600 to-cyan-600 rounded-2xl shadow-xl p-8 text-white text-center">
            <div className="flex items-center justify-center gap-2 mb-3">
              <MapPin size={24} />
              <h3 className="text-2xl font-bold">Location</h3>
            </div>
            <p className="text-lg">Chennai, Tamil Nadu, India</p>
          </div>

          <footer className="mt-16 text-center text-gray-600">
            <div className="mb-4">
              <p className="text-lg font-semibold text-gray-900 mb-2">Hari Prakash N</p>
              <p>Frontend Developer</p>
            </div>
            <div className="flex justify-center gap-6 mb-4">
              <a
                href="https://github.com/Hari190726"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-blue-600 transition-colors duration-300"
              >
                <Github size={24} />
              </a>
              <a
                href="mailto:hp138644@gmail.com"
                className="hover:text-blue-600 transition-colors duration-300"
              >
                <Mail size={24} />
              </a>
              <a
                href="https://portfoliohp1907.netlify.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-blue-600 transition-colors duration-300"
              >
                <ExternalLink size={24} />
              </a>
            </div>
            <p className="text-sm">&copy; 2025 Hari Prakash N. All rights reserved.</p>
          </footer>
        </div>
      </div>
    </section>
  );
};

export default Contact;
