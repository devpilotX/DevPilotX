"use client";

import { useState, type KeyboardEvent, type ReactNode } from "react";

type ToolTab = {
  id: string;
  label: string;
  icon: ReactNode;
  panel: ReactNode;
};

const tabId = (id: string) => `paisa-tool-${id}-tab`;
const panelId = (id: string) => `paisa-tool-${id}-panel`;

export function PaisaRealityTabs({ tools }: { tools: readonly [ToolTab, ...ToolTab[]] }) {
  const [active, setActive] = useState(0);

  function navigate(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const last = tools.length - 1;
    let next: number;
    switch (event.key) {
      case "ArrowLeft":
        next = index === 0 ? last : index - 1;
        break;
      case "ArrowRight":
        next = index === last ? 0 : index + 1;
        break;
      case "Home":
        next = 0;
        break;
      case "End":
        next = last;
        break;
      default:
        return;
    }
    event.preventDefault();
    setActive(next);
    document.getElementById(tabId(tools[next].id))?.focus();
  }

  return (
    <>
      <div role="tablist" aria-label="PaisaReality tools" className="grid grid-cols-3 gap-1 rounded-xl border border-white/15 bg-black/15 p-1 sm:gap-1.5">
        {tools.map((tool, index) => (
          <button
            key={tool.id}
            id={tabId(tool.id)}
            type="button"
            role="tab"
            aria-selected={active === index}
            aria-controls={panelId(tool.id)}
            tabIndex={active === index ? 0 : -1}
            onClick={() => setActive(index)}
            onKeyDown={event => navigate(event, index)}
            className="flex min-h-11 min-w-0 cursor-pointer items-center justify-center gap-1 rounded-lg px-1 text-center text-xs font-medium text-emerald-50 transition-colors hover:bg-white/10 focus-visible:outline-emerald-200 aria-selected:bg-[#dcf5bd] aria-selected:text-[#10251b] sm:gap-2 sm:px-3 sm:text-sm forced-colors:aria-selected:outline forced-colors:aria-selected:outline-2"
          >
            {tool.icon}
            {tool.label}
          </button>
        ))}
      </div>
      {tools.map((tool, index) => (
        <div key={tool.id} id={panelId(tool.id)} role="tabpanel" aria-labelledby={tabId(tool.id)} hidden={active !== index}>
          {tool.panel}
        </div>
      ))}
    </>
  );
}
