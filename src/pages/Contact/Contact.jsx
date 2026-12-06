import { ArrowRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';

import Breadcrumbs from '../../components/ui/Breadcrumbs';
import Button from '../../components/ui/Button';
import Container from '../../components/ui/Container';
import Field from '../../components/ui/Field';
import Input from '../../components/ui/Input';
import Select from '../../components/ui/Select';
import Title from '../../components/ui/Title';
import { PATHS } from '../../constants/routes';
import { useForm } from '../../hooks/useForm';
import { useToast } from '../../hooks/useToast';
import { describedBy } from '../../utils/describedBy';
import { isEmail } from '../../utils/validators';

const TOPICS = ['beforeBuying', 'order', 'warranty', 'return', 'other'];
const INFO = ['phone', 'whatsapp', 'email', 'pickup'];
const EMPTY = { name: '', email: '', topic: TOPICS[0], orderNumber: '', message: '' };

// Error codes (keys of contact:errors). The order number is optional; when given it starts with WT-.
function validate({ name, email, orderNumber, message }) {
  const errors = {};
  if (!name.trim()) errors.name = 'nameRequired';
  if (!email.trim()) errors.email = 'emailRequired';
  else if (!isEmail(email)) errors.email = 'emailInvalid';
  if (orderNumber.trim() && !/^WT-[\d-]+$/i.test(orderNumber.trim())) {
    errors.orderNumber = 'orderNumberInvalid';
  }
  if (!message.trim()) errors.message = 'messageRequired';
  return errors;
}

// The message box: the look of Input, taller and resizable.
const TEXTAREA =
  'min-h-37.5 w-full resize-y rounded-md border border-line-strong bg-surface p-3 text-body text-text placeholder:text-text-muted hover:border-text-muted aria-invalid:border-sale';

// The pick-up point (Alexandria) on Google Maps, with its labels in the page language.
const mapUrl = (lang) =>
  `https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d218360.4310268467!2d29.79007479001596!3d31.22400577124505!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14f5c49126710fd3%3A0xb4e0cda629ee6bb9!2sAlexandria%2C%20Alexandria%20Governorate!5e0!3m2!1s${lang}!2seg!4v1796473658439!5m2!1s${lang}!2seg`;

function Contact() {
  const { t, i18n } = useTranslation('contact');
  const toast = useToast();
  const form = useForm({ initialValues: EMPTY, validate });
  const errorOf = (name) => form.errorOf(name) && t(`errors.${form.errorOf(name)}`);
  const messageError = errorOf('message');

  // No back end: the message is "sent", the form empties and a toast says so.
  const send = () => {
    form.reset();
    toast.show({ title: t('form.sent') });
  };

  return (
    <Container as="section" className="pt-10 pb-18">
      <div>
        <Breadcrumbs
          items={[
            { label: t('breadcrumb.home'), to: PATHS.HOME },
            { label: t('breadcrumb.contact') },
          ]}
        />
        <Title
          as="h1"
          title={t('title')}
          style="mt-2 text-h2 leading-title-help tracking-title-help xl:text-title-help"
        />
        <p className="m-0 mt-2.5 max-w-150 text-lead leading-[1.6] text-text-body">
          {t('subtitle')}
        </p>
      </div>
      <div className="mt-8 grid grid-cols-1 items-start gap-10 md:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
        <form
          noValidate
          onSubmit={form.handleSubmit(send)}
          className="rounded-lg border border-ink p-6 md:p-8"
        >
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <Input
              id="contact-name"
              label={t('form.name.label')}
              placeholder={t('form.name.placeholder')}
              autoComplete="name"
              size="lg"
              {...form.field('name')}
              error={errorOf('name')}
            />
            <Input
              id="contact-email"
              type="email"
              label={t('form.email.label')}
              placeholder={t('form.email.placeholder')}
              autoComplete="email"
              size="lg"
              {...form.field('email')}
              error={errorOf('email')}
            />
            <Select
              id="contact-topic"
              label={t('form.topic.label')}
              options={TOPICS.map((topic) => ({
                value: topic,
                label: t(`form.topic.options.${topic}`),
              }))}
              size="lg"
              {...form.field('topic')}
            />
            <Input
              id="contact-order"
              label={t('form.orderNumber.label')}
              optionalText={t('form.orderNumber.optional')}
              placeholder={t('form.orderNumber.placeholder')}
              size="lg"
              {...form.field('orderNumber')}
              error={errorOf('orderNumber')}
            />
            <Field
              id="contact-message"
              label={t('form.message.label')}
              error={messageError}
              className="md:col-span-2"
            >
              <textarea
                id="contact-message"
                placeholder={t('form.message.placeholder')}
                className={TEXTAREA}
                aria-invalid={messageError ? true : undefined}
                aria-describedby={describedBy('contact-message', { error: messageError })}
                {...form.field('message')}
              />
            </Field>
          </div>
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
            <p className="m-0 text-caption text-text-muted">{t('form.privacyNote')}</p>
            <Button type="submit" size="xl">
              {t('form.submit')}
            </Button>
          </div>
        </form>
        <aside className="flex flex-col gap-4">
          <dl className="m-0 border-t border-ink">
            {INFO.map((key) => (
              <div key={key} className="border-b border-line py-4">
                <dt className="font-mono text-mono-xs leading-mono-xs text-text-muted uppercase">
                  {t(`info.${key}.label`)}
                </dt>
                <dd className="m-0 mt-1 text-lead font-semibold">{t(`info.${key}.value`)}</dd>
                {key !== 'pickup' && (
                  <dd className="m-0 mt-0.5 text-small text-text-muted">{t(`info.${key}.note`)}</dd>
                )}
              </div>
            ))}
          </dl>
          <iframe
            title={t('map.title')}
            src={mapUrl(i18n.language)}
            className="h-55 w-full rounded-lg border border-line"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
          <div className="rounded-lg border border-line px-6 py-5">
            <p className="m-0 font-semibold text-ink">{t('faqBanner.title')}</p>
            <div className="mt-1 flex flex-wrap items-center justify-between gap-3">
              <p className="m-0 text-small text-text-muted">{t('faqBanner.description')}</p>
              <Link
                to={PATHS.FAQ}
                className="group inline-flex items-center gap-1 font-semibold text-blue hover:text-blue-hover"
              >
                {t('faqBanner.link')}
                <ArrowRight
                  aria-hidden="true"
                  className="size-4 transition-transform duration-200 rtl:-scale-x-100 ltr:group-hover:translate-x-1 rtl:group-hover:-translate-x-1"
                />
              </Link>
            </div>
          </div>
        </aside>
      </div>
    </Container>
  );
}

export default Contact;
