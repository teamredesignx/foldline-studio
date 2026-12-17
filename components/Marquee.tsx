const sectors = [
  "Dental clinics",
  "Freight & logistics",
  "Independent restaurants",
  "Law firms",
  "Physiotherapy",
  "Coffee roasters",
  "Schools & tutors",
  "Builders & trades",
];

export default function Marquee() {
  const row = [...sectors, ...sectors];
  return (
    <div className="overflow-hidden border-y border-line bg-moss py-5 text-paper" aria-label="Sample sectors we design for">
      <div className="marquee flex w-max gap-12 whitespace-nowrap">
        {row.map((s, i) => (
          <span key={i} className="flex items-center gap-12 font-display text-xl">
            {s}
            <span className="text-flame" aria-hidden>
              ✦
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}
