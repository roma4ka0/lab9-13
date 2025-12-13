import Card from "./Card.jsx";

export default function CardGrid({ items, compact }) {
  return (
    <section className={compact ? "grid compact" : "grid"}>
      {items.map((it) => (
        <Card key={it.id} item={it} />
      ))}
    </section>
  );
}
