import { useRef, useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { AlertCircle, Send } from 'lucide-react';
import { cn } from '@/lib/cn';
import { whatsappUrl } from '@/lib/whatsapp';
import { CATEGORIES } from '@/data/products';

/**
 * ============================================================================
 * INQUIRY FORM
 * ============================================================================
 * There is no backend wired up, so this form does NOT claim to send or store
 * anything. On submit it validates, then hands the composed enquiry to
 * WhatsApp, which is a real delivery path the business already uses.
 *
 * TO CONNECT A BACKEND
 * Replace the body of `submitToBackend` below with a fetch to your endpoint
 * (or a form service such as Formspree / Web3Forms). The validation, error
 * states and success message already work — only the transport changes.
 * See CONTENT-TODO.md.
 * ============================================================================
 */

type Fields = {
  name: string;
  company: string;
  email: string;
  phone: string;
  interest: string;
  message: string;
};

type Errors = Partial<Record<keyof Fields, string>>;

const EMPTY: Fields = { name: '', company: '', email: '', phone: '', interest: '', message: '' };

/** Reasonable email shape check — deliberately permissive. */
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
/** Digits, spaces, dashes, brackets and an optional leading +. */
const PHONE_RE = /^\+?[\d\s()-]{7,20}$/;

function validate(values: Fields): Errors {
  const errors: Errors = {};

  if (!values.name.trim()) errors.name = 'Please enter your full name.';
  else if (values.name.trim().length < 2) errors.name = 'Please enter at least 2 characters.';

  if (!values.email.trim()) errors.email = 'Please enter your email address.';
  else if (!EMAIL_RE.test(values.email.trim()))
    errors.email = 'Please enter a valid email address, for example name@company.com.';

  if (values.phone.trim() && !PHONE_RE.test(values.phone.trim()))
    errors.phone = 'Please enter a valid phone number, including your country code.';

  if (!values.interest) errors.interest = 'Please choose which product line you are interested in.';

  if (!values.message.trim()) errors.message = 'Please tell us what you are looking for.';
  else if (values.message.trim().length < 15)
    errors.message = 'A little more detail helps us respond usefully — at least 15 characters.';

  return errors;
}

/** Composes the enquiry into a single readable WhatsApp message. */
function composeMessage(values: Fields): string {
  const lines = [
    'Value Greens Impex',
    '',
    'New enquiry from the website:',
    `Name: ${values.name.trim()}`,
    values.company.trim() ? `Company: ${values.company.trim()}` : null,
    `Email: ${values.email.trim()}`,
    values.phone.trim() ? `Phone: ${values.phone.trim()}` : null,
    `Product interest: ${values.interest}`,
    '',
    `Message: ${values.message.trim()}`,
  ].filter(Boolean);

  return lines.join('\n');
}

export function InquiryForm() {
  const [values, setValues] = useState<Fields>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [submitted, setSubmitted] = useState(false);
  const summaryRef = useRef<HTMLDivElement>(null);

  const setField = (field: keyof Fields) => (value: string) => {
    setValues((current) => ({ ...current, [field]: value }));
    // Clear the error as soon as the user starts correcting it.
    setErrors((current) => (current[field] ? { ...current, [field]: undefined } : current));
  };

  /**
   * Replace this with a real API call to store or email the enquiry.
   * It must resolve for the success state to be shown.
   */
  const submitToBackend = async (_values: Fields): Promise<void> => {
    // No endpoint configured yet — see the note at the top of this file.
    return Promise.resolve();
  };

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const found = validate(values);
    setErrors(found);

    if (Object.keys(found).length > 0) {
      // Move the user to the first problem.
      const firstField = Object.keys(found)[0];
      document.getElementById(firstField)?.focus();
      return;
    }

    await submitToBackend(values);
    window.open(whatsappUrl(composeMessage(values)), '_blank', 'noopener,noreferrer');
    setSubmitted(true);
    window.setTimeout(() => summaryRef.current?.focus(), 80);
  };

  const fieldClass = (hasError: boolean) =>
    cn(
      'w-full rounded-[3px] border bg-surface px-4 py-3.5 text-[0.9375rem] text-ink',
      'transition-[border-color,box-shadow] duration-300 outline-none',
      'placeholder:text-ink-muted/60',
      hasError
        ? 'border-chilli-500/70 focus:border-chilli-500 focus:shadow-[0_0_0_3px_rgb(178_58_43/0.12)]'
        : 'border-ink/12 focus:border-forest-600 focus:shadow-[0_0_0_3px_rgb(27_95_49/0.1)]',
    );

  const labelClass = 'block text-[0.8125rem] font-medium text-ink';

  if (submitted) {
    return (
      <motion.div
        ref={summaryRef}
        tabIndex={-1}
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        role="status"
        className="rounded-[3px] border border-forest-600/25 bg-forest-700/5 p-8 outline-none sm:p-10"
      >
        <h3 className="font-display text-[1.5rem] text-ink">Your enquiry is ready to send</h3>
        <p className="mt-4 text-[0.9375rem] leading-relaxed text-ink-soft">
          We have opened WhatsApp with your enquiry filled in. Press send there and it reaches us
          directly.
        </p>
        <p className="mt-3 text-[0.9375rem] leading-relaxed text-ink-soft">
          If WhatsApp did not open, you can copy the details into an email to{' '}
          <a href="mailto:info@valuegreensimpex.com" className="text-forest-700 underline underline-offset-4">
            info@valuegreensimpex.com
          </a>{' '}
          or call either partner on the numbers listed above.
        </p>

        <button
          type="button"
          onClick={() => {
            setValues(EMPTY);
            setSubmitted(false);
          }}
          className="mt-7 text-[0.875rem] font-medium text-forest-700 underline underline-offset-4 transition-colors hover:text-gold-700"
        >
          Send another enquiry
        </button>
      </motion.div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-6">
      <div className="grid gap-6 sm:grid-cols-2">
        <Field
          id="name"
          label="Full Name"
          required
          value={values.name}
          onChange={setField('name')}
          error={errors.name}
          autoComplete="name"
          placeholder="Your name"
          fieldClass={fieldClass}
          labelClass={labelClass}
        />

        <Field
          id="company"
          label="Company Name"
          value={values.company}
          onChange={setField('company')}
          error={errors.company}
          autoComplete="organization"
          placeholder="Your company"
          fieldClass={fieldClass}
          labelClass={labelClass}
        />

        <Field
          id="email"
          label="Email"
          type="email"
          required
          value={values.email}
          onChange={setField('email')}
          error={errors.email}
          autoComplete="email"
          placeholder="name@company.com"
          fieldClass={fieldClass}
          labelClass={labelClass}
        />

        <Field
          id="phone"
          label="Phone Number"
          type="tel"
          value={values.phone}
          onChange={setField('phone')}
          error={errors.phone}
          autoComplete="tel"
          placeholder="+1 555 000 0000"
          fieldClass={fieldClass}
          labelClass={labelClass}
        />
      </div>

      {/* Product interest */}
      <div>
        <label htmlFor="interest" className={labelClass}>
          Product Interest <span className="text-chilli-500">*</span>
        </label>
        <select
          id="interest"
          name="interest"
          required
          value={values.interest}
          onChange={(event) => setField('interest')(event.target.value)}
          aria-invalid={Boolean(errors.interest)}
          aria-describedby={errors.interest ? 'interest-error' : undefined}
          className={cn(fieldClass(Boolean(errors.interest)), 'mt-2 appearance-none pr-10')}
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' fill='none' stroke='%236b7365' stroke-width='1.8' stroke-linecap='round'%3E%3Cpath d='m4 6 4 4 4-4'/%3E%3C/svg%3E\")",
            backgroundRepeat: 'no-repeat',
            backgroundPosition: 'right 1rem center',
          }}
        >
          <option value="">Select a product line…</option>
          {CATEGORIES.map((category) => (
            <option key={category.slug} value={category.name}>
              {category.name}
            </option>
          ))}
          <option value="Spices and Garments">Both spices and garments</option>
        </select>
        <FieldError id="interest-error" message={errors.interest} />
      </div>

      {/* Message */}
      <div>
        <label htmlFor="message" className={labelClass}>
          Message <span className="text-chilli-500">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          value={values.message}
          onChange={(event) => setField('message')(event.target.value)}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? 'message-error' : 'message-hint'}
          placeholder="Product, form, quantity, packing and destination port — whatever you have so far."
          className={cn(fieldClass(Boolean(errors.message)), 'mt-2 resize-y')}
        />
        {!errors.message && (
          <p id="message-hint" className="mt-2 text-[0.75rem] text-ink-muted">
            The more specific the brief, the more useful our reply.
          </p>
        )}
        <FieldError id="message-error" message={errors.message} />
      </div>

      <div className="flex flex-col gap-4 pt-2 sm:flex-row sm:items-center">
        <button
          type="submit"
          className="group inline-flex h-13 items-center justify-center gap-2.5 rounded-full bg-forest-700 px-8 text-[0.9375rem] font-medium text-canvas transition-all duration-300 ease-[var(--ease-brand)] hover:bg-forest-800 hover:shadow-[0_10px_28px_-12px_rgb(4_19_10/0.6)] active:translate-y-px"
        >
          Submit Inquiry
          <Send
            size={16}
            className="transition-transform duration-300 ease-[var(--ease-brand)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </button>

        <p className="text-[0.75rem] leading-relaxed text-ink-muted sm:max-w-xs">
          Submitting opens WhatsApp with your enquiry prepared, so you can review it before sending.
        </p>
      </div>
    </form>
  );
}

/* -------------------------------------------------------------------------- */

function FieldError({ id, message }: { id: string; message?: string }) {
  return (
    <AnimatePresence>
      {message && (
        <motion.p
          id={id}
          role="alert"
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.22 }}
          className="flex items-start gap-1.5 overflow-hidden pt-2 text-[0.75rem] text-chilli-500"
        >
          <AlertCircle size={13} className="mt-0.5 shrink-0" aria-hidden="true" />
          {message}
        </motion.p>
      )}
    </AnimatePresence>
  );
}

type FieldProps = {
  id: keyof Fields;
  label: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  type?: string;
  required?: boolean;
  placeholder?: string;
  autoComplete?: string;
  fieldClass: (hasError: boolean) => string;
  labelClass: string;
};

function Field({
  id,
  label,
  value,
  onChange,
  error,
  type = 'text',
  required = false,
  placeholder,
  autoComplete,
  fieldClass,
  labelClass,
}: FieldProps) {
  return (
    <div>
      <label htmlFor={id} className={labelClass}>
        {label} {required && <span className="text-chilli-500">*</span>}
      </label>
      <input
        id={id}
        name={id}
        type={type}
        value={value}
        required={required}
        placeholder={placeholder}
        autoComplete={autoComplete}
        onChange={(event) => onChange(event.target.value)}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        className={cn(fieldClass(Boolean(error)), 'mt-2')}
      />
      <FieldError id={`${id}-error`} message={error} />
    </div>
  );
}
