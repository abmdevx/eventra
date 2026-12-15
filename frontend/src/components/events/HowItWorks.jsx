import { CalendarIcon, CheckIcon, TicketIcon } from "../ui";
import { Container } from "../layout";

const STEPS = [
  {
    icon: CalendarIcon,
    title: "Discover",
    text: "Browse events and filter by date or search by title and location.",
  },
  {
    icon: TicketIcon,
    title: "Register",
    text: "Reserve your spot in one click. Capacity is checked for you.",
  },
  {
    icon: CheckIcon,
    title: "Stay on top",
    text: "Follow your registration status and cancel anytime from one place.",
  },
];

export default function HowItWorks() {
  return (
    <section className="border-t border-line bg-surface">
      <Container className="py-16">
        <p className="text-xs font-semibold tracking-[0.14em] text-primary-ink uppercase">How it works</p>
        <h2 className="mt-2 font-display text-2xl font-bold text-ink sm:text-3xl">
          From browsing to booked in three steps
        </h2>
        <ol className="mt-10 grid gap-8 sm:grid-cols-3">
          {STEPS.map(({ icon: Icon, title, text }, index) => (
            <li key={title} className="relative">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-md bg-navy text-accent">
                  <Icon width={20} height={20} />
                </span>
                <span className="font-display text-sm font-bold text-ink-muted tabular-nums">
                  0{index + 1}
                </span>
              </div>
              <h3 className="mt-4 font-display text-lg font-semibold text-ink">{title}</h3>
              <p className="mt-1.5 text-sm leading-6 text-ink-soft">{text}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
