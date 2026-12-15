import { Link } from "react-router-dom";
import { CalendarIcon, CheckIcon, TicketIcon } from "../ui";
import { Logo } from "../shared";

const POINTS = [
  { icon: CalendarIcon, text: "Browse upcoming events by date or location" },
  { icon: TicketIcon, text: "Reserve a spot in one click" },
  { icon: CheckIcon, text: "Track and cancel registrations anytime" },
];

/** Split-screen layout for Login and Register: brand panel on the left, form on the right. */
export default function AuthShell({ title, subtitle, children, footer }) {
  return (
    <div className="grid min-h-screen lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
      <aside className="on-navy relative hidden overflow-hidden bg-navy p-12 text-white lg:flex lg:flex-col lg:justify-between">
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-[0.07] [background-image:radial-gradient(circle,#fff_1px,transparent_1px)] [background-size:22px_22px] [mask-image:linear-gradient(to_bottom_right,#000,transparent_75%)]"
        />
        <Link to="/" aria-label="Eventra home" className="relative w-fit rounded-md">
          <Logo className="h-9 w-9" withWordmark tone="dark" />
        </Link>
        <div className="relative">
          <h2 className="max-w-md font-display text-4xl leading-tight font-bold">
            Find the events worth <span className="text-accent">showing up for.</span>
          </h2>
          <ul className="mt-8 space-y-4">
            {POINTS.map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-center gap-3 text-white/80">
                <span className="flex h-8 w-8 items-center justify-center rounded-md bg-white/10 text-accent">
                  <Icon width={16} height={16} />
                </span>
                {text}
              </li>
            ))}
          </ul>
        </div>
        <p className="relative text-xs text-white/55">© {new Date().getFullYear()} Eventra</p>
      </aside>

      <main id="main" className="flex flex-col justify-center px-4 py-10 sm:px-8">
        <div className="mx-auto w-full max-w-sm">
          <Link to="/" aria-label="Eventra home" className="mb-8 inline-block rounded-md lg:hidden">
            <Logo className="h-9 w-9" withWordmark />
          </Link>
          <h1 className="font-display text-2xl font-bold text-ink sm:text-3xl">{title}</h1>
          <p className="mt-2 text-sm text-ink-soft">{subtitle}</p>
          <div className="mt-8">{children}</div>
          <p className="mt-8 text-center text-sm text-ink-soft">{footer}</p>
        </div>
      </main>
    </div>
  );
}
