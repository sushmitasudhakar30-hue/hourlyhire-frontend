import { useState } from 'react';
import { Plus } from 'lucide-react';

/**
 * Accessible single-open accordion.
 * `items`: [{ id, question, answer, category? }]
 */
export default function Accordion({
  items,
  defaultOpenId = null,
  idPrefix = 'accordion',
  showCategory = false,
  className = '',
}) {
  const [openId, setOpenId] = useState(defaultOpenId);

  return (
    <div className={`accordion ${className}`.trim()}>
      {items.map((item) => {
        const isOpen = openId === item.id;
        const buttonId = `${idPrefix}-button-${item.id}`;
        const panelId = `${idPrefix}-panel-${item.id}`;

        return (
          <div key={item.id} className={`accordion__item${isOpen ? ' is-open' : ''}`}>
            <h3 className="accordion__heading">
              <button
                type="button"
                id={buttonId}
                className="accordion__trigger"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenId(isOpen ? null : item.id)}
              >
                <span className="accordion__trigger-text">
                  {showCategory && item.category && (
                    <span className="accordion__category">{item.category}</span>
                  )}
                  <span className="accordion__question">{item.question}</span>
                </span>
                <span className="accordion__icon" aria-hidden="true">
                  <Plus size={18} strokeWidth={2.3} />
                </span>
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              aria-hidden={!isOpen}
              className="accordion__panel"
            >
              <div className="accordion__panel-inner">
                <p className="accordion__answer">{item.answer}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
