const items = [
  '22K Hallmarked Gold',
  '✦',
  '925 Silver',
  '✦',
  'Brahma Kumaris Collection',
  '✦',
  'Diamond Jewellery',
  '✦',
  'Certified Gemstones',
  '✦',
  'Abu Road, Rajasthan',
  '✦',
];

export default function MarqueeStrip() {
  const doubled = [...items, ...items];

  return (
    <div
      className="w-full bg-gold overflow-hidden h-12 flex items-center"
      aria-hidden="true"
    >
      <div className="flex animate-marquee whitespace-nowrap">
        {doubled.map((item, i) => (
          <span
            key={i}
            className="font-body font-medium text-white text-[0.7rem] tracking-[0.2em] uppercase mx-6"
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
