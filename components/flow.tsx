// A simple left to right data flow. Stacks top to bottom on phones.
export function Flow({ steps }: { steps: { label: string; detail: string }[] }) {
  return (
    <ol className="flex flex-col md:flex-row">
      {steps.map((step, i) => (
        <li
          key={step.label}
          className="relative -mt-px flex-1 border border-line bg-paper p-5 first:mt-0 first:rounded-t-xl last:rounded-b-xl md:-ml-px md:mt-0 md:first:ml-0 md:first:rounded-l-xl md:first:rounded-tr-none md:last:rounded-r-xl md:last:rounded-bl-none"
        >
          <p className="font-display font-semibold">{step.label}</p>
          <p className="mt-1 text-sm leading-snug text-muted">{step.detail}</p>
          {i < steps.length - 1 && (
            <span
              aria-hidden="true"
              className="absolute -bottom-[7px] left-8 z-10 h-3 w-3 rotate-[135deg] border-r border-t border-line bg-paper md:-right-[7px] md:bottom-auto md:left-auto md:top-7 md:rotate-45"
            />
          )}
        </li>
      ))}
    </ol>
  );
}
