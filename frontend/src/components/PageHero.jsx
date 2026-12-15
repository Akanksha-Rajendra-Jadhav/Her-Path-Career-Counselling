import Reveal from './Reveal.jsx';
export default function PageHero({ eyebrow, title, lead, children }) {
  return (
    <section className="page-hero">
      <div className="bar">
        <Reveal>
          <p className="eyebrow">{eyebrow}</p>
          <h1>{title}</h1>
          {lead && <p className="lead maxw">{lead}</p>}
          {children}
        </Reveal>
      </div>
    </section>
  );
}
