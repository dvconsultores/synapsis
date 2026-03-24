import { useState, useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { MapPin, Phone, Mail, Send, CheckCircle } from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Contact = () => {
  const { t } = useTranslation();
  const sectionRef = useRef<HTMLDivElement>(null);
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    country: '',
    projectType: '',
    message: '',
    privacy: false,
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Left content
      gsap.fromTo(
        '.contact-left',
        { x: -40, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.6,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
          },
        }
      );

      // Contact info items
      gsap.fromTo(
        '.contact-info-item',
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.4,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.contact-info',
            start: 'top 80%',
          },
        }
      );

      // Form
      gsap.fromTo(
        '.contact-form',
        { x: 40, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.7,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
          },
        }
      );

      // Form fields
      gsap.fromTo(
        '.form-field',
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.4,
          stagger: 0.08,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.contact-form',
            start: 'top 70%',
          },
        }
      );

      // Submit button
      gsap.fromTo(
        '.submit-btn',
        { scale: 0.9, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 0.5,
          ease: 'elastic.out(1, 0.5)',
          scrollTrigger: {
            trigger: '.contact-form',
            start: 'top 65%',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setIsSubmitting(false);
    setIsSubmitted(true);
  };

  const projectTypes = t('contact.form.projectTypes', { returnObjects: true }) as string[];

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative w-full py-24 lg:py-32 bg-gradient-to-br from-[#0a1628] via-[#0f172a] to-[#1e3a5f]"
    >
      {/* Background glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(0,168,107,0.1)_0%,transparent_50%)]" />

      <div className="relative z-10 w-full px-6 lg:px-12 xl:px-20">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 max-w-[1800px] mx-auto">
          {/* Left Column - Info */}
          <div className="contact-left flex flex-col gap-8">
            <div>
              <span className="section-label block mb-4">
                {t('contact.label')}
              </span>
              <h2 className="font-montserrat font-bold text-3xl sm:text-4xl lg:text-5xl text-white mb-6">
                {t('contact.headline')}
              </h2>
              <p className="text-lg text-gray-300">
                {t('contact.description')}
              </p>
            </div>

            {/* Contact Info */}
            <div className="contact-info flex flex-col gap-6">
              <div className="contact-info-item flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-[rgba(0,168,107,0.1)] border border-[rgba(0,168,107,0.3)] flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-5 h-5 text-[#00a86b]" />
                </div>
                <div>
                  <h4 className="font-montserrat font-semibold text-white mb-1">Dirección</h4>
                  <p className="text-gray-400">{t('contact.info.address')}</p>
                </div>
              </div>

              <div className="contact-info-item flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-[rgba(0,168,107,0.1)] border border-[rgba(0,168,107,0.3)] flex items-center justify-center flex-shrink-0">
                  <Phone className="w-5 h-5 text-[#00a86b]" />
                </div>
                <div>
                  <h4 className="font-montserrat font-semibold text-white mb-1">Teléfono</h4>
                  <p className="text-gray-400">{t('contact.info.phone')}</p>
                </div>
              </div>

              <div className="contact-info-item flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-[rgba(0,168,107,0.1)] border border-[rgba(0,168,107,0.3)] flex items-center justify-center flex-shrink-0">
                  <Mail className="w-5 h-5 text-[#00a86b]" />
                </div>
                <div>
                  <h4 className="font-montserrat font-semibold text-white mb-1">Email</h4>
                  <p className="text-gray-400">{t('contact.info.email')}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Form */}
          <div className="contact-form">
            {isSubmitted ? (
              <div className="h-full flex flex-col items-center justify-center p-8 rounded-2xl bg-[rgba(0,168,107,0.1)] border border-[rgba(0,168,107,0.3)] text-center">
                <CheckCircle className="w-16 h-16 text-[#00a86b] mb-4" />
                <h3 className="font-montserrat font-bold text-2xl text-white mb-2">
                  ¡Mensaje Enviado!
                </h3>
                <p className="text-gray-300">
                  Gracias por contactarnos. Nuestro equipo se pondrá en contacto contigo pronto.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="p-8 rounded-2xl bg-card-gradient border border-[rgba(0,168,107,0.2)]">
                <div className="grid sm:grid-cols-2 gap-4">
                  {/* Name */}
                  <div className="form-field">
                    <label className="block text-sm text-gray-400 mb-2">
                      {t('contact.form.name')}
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="input-field"
                      placeholder="John Doe"
                    />
                  </div>

                  {/* Company */}
                  <div className="form-field">
                    <label className="block text-sm text-gray-400 mb-2">
                      {t('contact.form.company')}
                    </label>
                    <input
                      type="text"
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      className="input-field"
                      placeholder="Empresa S.A."
                    />
                  </div>

                  {/* Email */}
                  <div className="form-field">
                    <label className="block text-sm text-gray-400 mb-2">
                      {t('contact.form.email')}
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="input-field"
                      placeholder="john@empresa.com"
                    />
                  </div>

                  {/* Phone */}
                  <div className="form-field">
                    <label className="block text-sm text-gray-400 mb-2">
                      {t('contact.form.phone')}
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="input-field"
                      placeholder="+1 234 567 890"
                    />
                  </div>

                  {/* Country */}
                  <div className="form-field">
                    <label className="block text-sm text-gray-400 mb-2">
                      {t('contact.form.country')}
                    </label>
                    <input
                      type="text"
                      name="country"
                      value={formData.country}
                      onChange={handleChange}
                      className="input-field"
                      placeholder="Estados Unidos"
                    />
                  </div>

                  {/* Project Type */}
                  <div className="form-field">
                    <label className="block text-sm text-gray-400 mb-2">
                      {t('contact.form.projectType')}
                    </label>
                    <select
                      name="projectType"
                      value={formData.projectType}
                      onChange={handleChange}
                      className="input-field"
                    >
                      <option value="">{t('contact.form.projectType')}</option>
                      {projectTypes.map((type, index) => (
                        <option key={index} value={type}>{type}</option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Message */}
                <div className="form-field mt-4">
                  <label className="block text-sm text-gray-400 mb-2">
                    {t('contact.form.message')}
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={4}
                    className="input-field resize-none"
                    placeholder="Cuéntanos sobre tu proyecto..."
                  />
                </div>

                {/* Privacy Checkbox */}
                <div className="form-field mt-4 flex items-start gap-3">
                  <input
                    type="checkbox"
                    name="privacy"
                    checked={formData.privacy}
                    onChange={handleChange}
                    required
                    className="mt-1 w-4 h-4 rounded border-gray-600 bg-[rgba(255,255,255,0.05)] text-[#00a86b] focus:ring-[#00a86b]"
                  />
                  <label className="text-sm text-gray-400">
                    {t('contact.form.privacy')}
                  </label>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="submit-btn mt-6 w-full btn-primary flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      Enviando...
                    </>
                  ) : (
                    <>
                      {t('contact.form.submit')}
                      <Send className="w-5 h-5" />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
