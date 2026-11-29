import SectionHeader from '../ui/SectionHeader';

/** One titled block of the account page. `message` confirms the last change to screen readers too. */
function AccountSection({ title, message, children }) {
  return (
    <section className="flex flex-col gap-5">
      <SectionHeader title={title} size="sm" />
      {children}
      <p className="text-small font-medium text-success empty:hidden" role="status">
        {message}
      </p>
    </section>
  );
}

export default AccountSection;
