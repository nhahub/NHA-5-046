import { ArrowRight } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';

import Breadcrumbs from '../../components/ui/Breadcrumbs';
import Title from '../../components/ui/Title';
import Toast from '../../components/ui/Toast';
import { PATHS } from '../../constants/routes';

const SHOW_MS = 3000;
const EXIT_MS = 200;
function Contact() {
  const { t } = useTranslation('contact');

  const [toast, setToast] = useState(null);
  const [exiting, setExiting] = useState(false);

  const exitTimer = useRef(null);
  const hideTimer = useRef(null);
  const clearTimers = () => {
    clearTimeout(exitTimer.current);
    clearTimeout(hideTimer.current);
  };
  const triggerToast = (title, tone = 'success') => {
    clearTimers();
    setExiting(false);
    setToast({ title, tone });

    exitTimer.current = setTimeout(() => setExiting(true), SHOW_MS);
    hideTimer.current = setTimeout(() => setToast(null), SHOW_MS + EXIT_MS);
  };

  useEffect(() => clearTimers, []);

  const handleSubmit = (e) => {
    e.preventDefault();

    const form = e.currentTarget;

    form.reset();

    triggerToast('Message sent successfully');
  };
  return (
    <section className="mx-30 mt-16">
      <div>
        <Breadcrumbs
          items={[
            { label: t('breadcrumb.home'), to: PATHS.HOME },
            { label: t('breadcrumb.contact') },
          ]}
        />
        <Title title="Talk to a person" style="text-[48px] my-2" />
        <p className=" text-text-body text-[17px] max-w-150">
          Questions about a laptop, an order or a warranty claim. We reply within one working day,
          usually much sooner.
        </p>
      </div>
      <div className="flex flex-col lg:flex-row gap-5 justify-between">
        <div>
          <form onSubmit={handleSubmit} className="border border-ink-border rounded-lg p-8 mt-8">
            <div className="grid grid-cols-1 justify-items-center gap-5 md:grid-cols-2">
              <div className="pb-3 w-full">
                <p className="pb-2 text-ink text-body font-semibold">Your Name</p>
                <input
                  type="text"
                  required
                  placeholder="Enter Your Name"
                  className="rounded-md outline-0 border border-line-strong max-w-full p-2 w-75 "
                  name="name"
                />
              </div>
              <div className="pb-3 w-full">
                <p className="pb-2 text-ink text-body font-semibold">Email</p>
                <input
                  type="email"
                  required
                  placeholder="Enter Your Email"
                  className="rounded-md outline-0 border border-line-strong max-w-full p-2 w-75 "
                  name="email"
                />
              </div>
              <div className="pb-3 w-full">
                <p className="pb-2 text-ink text-body font-semibold">Topic</p>
                <input
                  type="text"
                  placeholder="Enter Your Name"
                  className="rounded-md outline-0 border border-line-strong max-w-full p-2 w-75 "
                  name="topic"
                />
              </div>
              <div className="pb-3 w-full">
                <p className="pb-2 text-ink text-body font-semibold">Order Number</p>
                <input
                  type="text"
                  required
                  placeholder="Enter Your Name"
                  className="rounded-md outline-0 border border-line-strong max-w-full w-75  p-2"
                  name="orderNumber"
                />
              </div>
            </div>
            <div className="py-3 w-full ">
              <p className="pb-2 text-ink text-body font-semibold">Message</p>
              <textarea
                rows={4}
                placeholder="Model, what you need, and anything you already tried."
                className="rounded-md outline-0 border border-line-strong p-2 w-full"
                name="message"
              />
            </div>
            <div className="flex flex-col lg:flex-row justify-between items-center gap-3 pt-5">
              <p className="text-text-muted text-body">
                We only use your details to answer this message.
              </p>
              <button
                type="submit"
                className="bg-(image:--navy-blue-gradient) border-none rounded-md text-surface cursor-pointer hover:brightness-110 transition-colors duration-300 px-6 py-3"
              >
                Send Message
              </button>
            </div>
          </form>
          {toast && (
            <div
              className="absolute top-3/4 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white p-4 rounded shadow"
              role="status"
              aria-live="polite"
            >
              <Toast title={toast.title} tone={toast.tone} exiting={exiting} />
            </div>
          )}
        </div>
        <div className="border-t border-ink p-2">
          <div className="border-b border-line-strong py-3">
            <p className="text-text-muted text-mono-xs">PHONE</p>
            <p className="py-2">Store phone number</p>
            <p className="text-text-muted text-mono-xs">Sat-Thu, 10:00-22:00</p>
          </div>
          <div className="border-b border-line-strong py-3">
            <p className="text-text-muted text-mono-xs">WHATSAPP</p>
            <p className="py-2">WhatsApp number</p>
            <p className="text-text-muted text-mono-xs">Photos of the issue help us reply faster</p>
          </div>
          <div className="border-b border-line-strong py-3">
            <p className="text-text-muted text-mono-xs">EMAIL</p>
            <p className="py-2">support email</p>
            <p className="text-text-muted text-mono-xs">One working day</p>
          </div>
          <div className="border-b border-line-strong py-3">
            <p className="text-text-muted text-mono-xs">PICK-UP POINT</p>
            <p className="py-2">Store address</p>
          </div>
          <div className="relative w-full overflow-hidden shadow-sm py-3">
            <iframe
              title="our location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d218360.4310268467!2d29.79007479001596!3d31.22400577124505!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14f5c49126710fd3%3A0xb4e0cda629ee6bb9!2sAlexandria%2C%20Alexandria%20Governorate!5e0!3m2!1sen!2seg!4v1796473658439!5m2!1sen!2seg"
              className="w-full h-[220px] border-0 rounded-md"
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
          <div className=" border border-line-soft rounded-lg px-6 py-5">
            <p className="text-ink text-body pb-2">Quick answer?</p>
            <div className="flex flex-col md:flex-row justify-between gap-3 ">
              <p className="text-text-muted text-[13px]">
                Delivery, installments and returns are in the FAQ.
              </p>

              <Link to={PATHS.FAQ} className="flex justify-center items-center gap-1 px-2">
                <span className=" text-card-title font-semibold text-blue">FAQ</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
export default Contact;
