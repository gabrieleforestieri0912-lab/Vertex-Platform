import Image from "next/image";

const contacts = [
  { label: "Email", href: "mailto:gabrieleforestieri0912@gmail.com" },
  { label: "GitHub", href: "https://github.com/gabrieleforestieri0912-lab" },
];

export function Footer() {
  return (
    <footer className="flex flex-col gap-4 px-6 py-8 text-sm text-fg-subtle sm:flex-row sm:items-center sm:justify-between md:px-10">
      <div className="flex items-center gap-2.5">
        <Image src="/vertex.png" alt="" width={20} height={20} className="rounded" />
        <span>&copy; {new Date().getFullYear()} Vertex</span>
      </div>
      <ul className="flex gap-5">
        {contacts.map((c) => (
          <li key={c.href}>
            <a
              href={c.href}
              {...(c.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="transition-colors hover:text-fg focus-visible:outline focus-visible:outline-2 focus-visible:outline-fg"
            >
              {c.label}
            </a>
          </li>
        ))}
      </ul>
    </footer>
  );
}
