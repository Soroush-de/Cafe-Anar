"use client";

import { useEffect, useRef, useState } from "react";
import { categories, items, tableLayouts, ITEMS_PER_TABLE_PAGE, byId } from "@/lib/menu/index";
import { fa, toman } from "@/lib/format";
import Glyph, { MiniGlyph } from "./Glyph";
import { Stepper } from "./CartDrawer";
import { useAvailability } from "./AvailabilityProvider";
import { useCart } from "./CartProvider";

const LONG_LABEL_LENGTH = 15;

// اسم‌های بلند زیر شکل در دو خط می‌آیند تا به آیتم کناری نخورند.
function splitLabel(name) {
  if (name.length <= LONG_LABEL_LENGTH) return [name];
  const words = name.split(" ");
  let bestSplit = 1;
  let bestGap = Infinity;
  for (let i = 1; i < words.length; i += 1) {
    const gap = Math.abs(words.slice(0, i).join(" ").length - words.slice(i).join(" ").length);
    if (gap < bestGap) [bestSplit, bestGap] = [i, gap];
  }
  return [words.slice(0, bestSplit).join(" "), words.slice(bestSplit).join(" ")];
}

function TableScene({ pageItems, layout, selectedId, onSelect }) {
  const { isSoldOut } = useAvailability();

  return (
    <svg className="table-svg" viewBox="0 0 640 520" role="group" aria-label="میز انار؛ روی هر چیز بزن تا ببینی">
      <defs>
        <radialGradient id="tableLight" cx="42%" cy="34%" r="80%">
          <stop offset="0" stopColor="#7a2a3a" />
          <stop offset="0.55" stopColor="#4a1621" />
          <stop offset="1" stopColor="#260a10" />
        </radialGradient>
        <filter id="soft" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="7" /></filter>
        <filter id="soldOutTone"><feColorMatrix type="saturate" values="0.05" /></filter>
      </defs>
      <rect width="640" height="520" fill="url(#tableLight)" />
      <g stroke="#fff" strokeWidth="1" opacity="0.05" fill="none">
        <path d="M0 90H640M0 190H640M0 300H640M0 410H640" />
      </g>
      <polygon points="-40,0 170,0 420,520 210,520" fill="#ffd9a8" opacity="0.06" />
      <polygon points="190,0 300,0 560,520 450,520" fill="#ffd9a8" opacity="0.04" />

      <g transform="translate(592 466)" aria-hidden="true">
        <circle r="30" fill="#8a1a2d" /><circle cx="-8" cy="-8" r="10" fill="#b3122b" opacity="0.7" />
        <path d="M-6 -28L-10 -40 0 -32 10 -40 6 -28Z" fill="#6b1222" />
      </g>

      {pageItems.map((item, index) => {
        const slot = layout[index];
        const isSelected = item.id === selectedId;
        const soldOut = isSoldOut(item);
        const select = () => onSelect(item.id);

        return (
          <g key={item.id} transform={`translate(${slot.x} ${slot.y})`}>
            <g
              className={`table-item${isSelected ? " is-on" : ""}${soldOut ? " is-soldout" : ""}`}
              style={{ "--d": `${index * 70}ms` }}
              role="button"
              tabIndex={0}
              aria-pressed={isSelected}
              aria-label={`${item.name}، ${toman(item.price)}${soldOut ? "، تمام شده" : ""}`}
              onClick={select}
              onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); select(); } }}
            >
              <circle r="76" fill="transparent" />
              <circle className="ring" r="88" fill="none" stroke="#f7efe2" strokeWidth="2.5" strokeDasharray="2 9" strokeLinecap="round" />
              <g
                className="glyph"
                transform={`rotate(${slot.r}) scale(${(item.scale || 1) * 1.22})`}
                filter={soldOut ? "url(#soldOutTone)" : undefined}
              >
                <Glyph glyph={item.glyph} shadow />
              </g>
              {soldOut && (
                <g className="sold-badge" aria-hidden="true">
                  <rect x="-38" y="-14" width="76" height="28" rx="14" />
                  <text textAnchor="middle" y="6">تمام شد</text>
                </g>
              )}
            </g>
          </g>
        );
      })}

      {/* اسم‌ها آخر کشیده می‌شوند تا هیچ شکلی رویشان را نپوشاند */}
      {pageItems.map((item, index) => {
        const slot = layout[index];
        const [firstLine, secondLine] = splitLabel(item.name);

        return (
          <text
            key={item.id}
            className={`tlabel${item.id === selectedId ? " is-on" : ""}${isSoldOut(item) ? " is-soldout" : ""}`}
            transform={`translate(${slot.x} ${slot.y + 108})`}
            textAnchor="middle"
            pointerEvents="none"
            aria-hidden="true"
          >
            <tspan x="0">{firstLine}</tspan>
            {secondLine && <tspan x="0" dy="21">{secondLine}</tspan>}
          </text>
        );
      })}
    </svg>
  );
}

function TablePager({ page, pageCount, onChange }) {
  return (
    <nav className="table-pager" aria-label="صفحه‌های میز">
      <button type="button" className="btn btn-outline" disabled={page === 0} onClick={() => onChange(page - 1)}>قبلی</button>
      <span aria-live="polite">{fa(page + 1)} از {fa(pageCount)}</span>
      <button type="button" className="btn btn-outline" disabled={page === pageCount - 1} onClick={() => onChange(page + 1)}>بعدی</button>
    </nav>
  );
}

function Detail({ item }) {
  const { qty, add, setQty, setOpen } = useCart();
  const { isSoldOut } = useAvailability();
  const soldOut = isSoldOut(item);
  const quantity = qty(item.id);
  const pairItem = item.pairWith ? byId[item.pairWith] : null;
  const showPair = pairItem && !isSoldOut(pairItem) && qty(pairItem.id) === 0;
  const [justAdded, setJustAdded] = useState(false);
  const timer = useRef();
  useEffect(() => () => clearTimeout(timer.current), []);

  const onAdd = () => {
    add(item.id);
    setJustAdded(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setJustAdded(false), 1400);
  };

  return (
    <div className="panel" aria-live="polite">
      {item.signature && <p className="sig"><span className="sig-dot" aria-hidden="true" />امضای انار</p>}
      <h3>{item.name}</h3>
      {item.description && <p className="desc">{item.description}</p>}
      <p className={`price${soldOut ? " is-struck" : ""}`}>{toman(item.price)}</p>
      {soldOut ? (
        <button type="button" className="btn btn-outline btn-block" disabled>فعلاً تمام شده</button>
      ) : quantity === 0 ? (
        <button type="button" className="btn btn-red btn-block" onClick={onAdd}>{justAdded ? "اضافه شد ✓" : "اضافه به سفارش"}</button>
      ) : (
        <div className="panel-q">
          <Stepper value={quantity} onChange={(n) => setQty(item.id, n)} label={item.name} />
          <button type="button" className="btn btn-outline" onClick={() => setOpen(true)}>مشاهده‌ی سفارش</button>
        </div>
      )}
      {showPair && (
        <button type="button" className="pair" onClick={() => add(pairItem.id)}>
          <MiniGlyph glyph={pairItem.glyph} size={44} />
          <span>کنارش بد نیست: <strong>{pairItem.name}</strong><small>{toman(pairItem.price)} · اضافه کن</small></span>
        </button>
      )}
    </div>
  );
}

export default function OrderStudio() {
  const [categoryId, setCategoryId] = useState(categories[0].id);
  const [view, setView] = useState("table");
  const [page, setPage] = useState(0);
  const category = categories.find((c) => c.id === categoryId);
  const categoryItems = items.filter((item) => item.category === categoryId);
  const [selectedId, setSelectedId] = useState(categoryItems[0].id);
  const selected = categoryItems.find((item) => item.id === selectedId) ?? categoryItems[0];
  const { qty, add, setQty } = useCart();
  const { isSoldOut } = useAvailability();

  const pageCount = Math.ceil(categoryItems.length / ITEMS_PER_TABLE_PAGE);
  const pageStart = page * ITEMS_PER_TABLE_PAGE;
  const pageItems = categoryItems.slice(pageStart, pageStart + ITEMS_PER_TABLE_PAGE);

  const pickCategory = (id) => {
    setCategoryId(id);
    setPage(0);
    setSelectedId(items.find((item) => item.category === id).id);
  };

  const goToPage = (nextPage) => {
    setPage(nextPage);
    setSelectedId(categoryItems[nextPage * ITEMS_PER_TABLE_PAGE].id);
  };

  return (
    <section className="studio" id="order" aria-labelledby="order-title">
      <div className="studio-head">
        <h2 id="order-title">سفارش بده</h2>
        <p>یه دسته انتخاب کن، بعد از روی میز بردار.</p>
      </div>

      <div className="studio-bar">
        <div className="cats" role="group" aria-label="دسته‌بندی منو">
          {categories.map((c) => (
            <button key={c.id} type="button" className="cat" aria-pressed={c.id === categoryId} onClick={() => pickCategory(c.id)}>
              {c.label}
            </button>
          ))}
        </div>
        <div className="seg seg-small" role="group" aria-label="نحوه‌ی نمایش">
          <button type="button" aria-pressed={view === "table"} onClick={() => setView("table")}>روی میز</button>
          <button type="button" aria-pressed={view === "list"} onClick={() => setView("list")}>فهرست</button>
        </div>
      </div>
      <p className="cat-note">{category.note}</p>

      {view === "table" ? (
        <div className="stage">
          <div className="table-column">
            <div className="table-wrap" key={`${categoryId}-${page}`}>
              <TableScene
                pageItems={pageItems}
                layout={tableLayouts[page % tableLayouts.length]}
                selectedId={selected.id}
                onSelect={setSelectedId}
              />
            </div>
            {pageCount > 1 && <TablePager page={page} pageCount={pageCount} onChange={goToPage} />}
          </div>
          <Detail key={selected.id} item={selected} />
        </div>
      ) : (
        <ul className="menu-list" key={categoryId}>
          {categoryItems.map((item, index) => {
            const quantity = qty(item.id);
            const soldOut = isSoldOut(item);
            return (
              <li key={item.id} className={soldOut ? "is-soldout" : undefined} style={{ "--d": `${index * 50}ms` }}>
                <MiniGlyph glyph={item.glyph} />
                <div className="ml-main">
                  <div className="ml-head">
                    <h3>{item.name}</h3>
                    <span className="leader" aria-hidden="true" />
                    <span className={`ml-price${soldOut ? " is-struck" : ""}`}>{toman(item.price)}</span>
                  </div>
                  <p>{item.description}{item.signature && <span className="sig-inline"> · امضای انار</span>}</p>
                </div>
                {soldOut ? (
                  <span className="soldout-tag">تمام شد</span>
                ) : quantity === 0 ? (
                  <button type="button" className="add-btn" onClick={() => add(item.id)} aria-label={`اضافه کردن ${item.name}`}>+</button>
                ) : (
                  <Stepper value={quantity} onChange={(n) => setQty(item.id, n)} label={item.name} />
                )}
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
