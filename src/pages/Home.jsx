import { useState } from "react";
import { news } from "../data/news.js";
import Toggle from "../components/Toggle.jsx";
import CardGrid from "../components/CardGrid.jsx";

export default function Home() {
  const [compact, setCompact] = useState(false);

  return (
    <>
      <div className="controls">
        <h2 style={{ margin: 0 }}>Новини</h2>
        <Toggle compact={compact} onToggle={() => setCompact(!compact)} />
      </div>

      <CardGrid items={news} compact={compact} />
    </>
  );
}
