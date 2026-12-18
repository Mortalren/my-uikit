import { useState } from 'react';

export const Tabs = ({ tabs }) => {
  const [activeId, setActiveId] = useState(tabs[0]?.id);

  return (
    <div>
      <div className="tabs-header">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            className={`tab-btn ${activeId === tab.id ? 'active' : ''}`}
            onClick={() => setActiveId(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>
      <div>{tabs.find((t) => t.id === activeId)?.content}</div>
    </div>
  );
};