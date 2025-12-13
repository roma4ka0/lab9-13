export default function Card({ item }) {
  const prettyDate = new Date(item.date).toLocaleDateString("uk-UA");

  return (
    <article className="card">
      <img src={item.img} alt={item.title} />
      <div className="card-body">
        <div className="card-meta">
          <span>{prettyDate}</span>
          <span>ID: {item.id}</span>
        </div>

        <h4 className="card-title">{item.title}</h4>
        <p className="card-text">{item.text}</p>

        <a className="card-link" href={item.link} target="_blank" rel="noreferrer">
          Детальніше
        </a>
      </div>
    </article>
  );
}
