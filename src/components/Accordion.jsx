import { useState } from 'react';

export const Accordion = ({ items }) => {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <div>
      {items.map((item, idx) => (
        <div key={idx} className="accordion-item">
          <button className="accordion-header" onClick={() => setOpenIndex(openIndex === idx ? null : idx)}>
            <span>{item.title}</span>
            <span>{openIndex === idx ? '−' : '+'}</span>
          </button>
          {openIndex === idx && <div className="accordion-body">{item.content}</div>}
        </div>
      ))}
    </div>
  );
};