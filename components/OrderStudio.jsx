"use client";

import { useEffect, useRef, useState } from "react";
import { categories, items, slots, byId } from "@/lib/menu";
import { toman } from "@/lib/format";
import Glyph, { MiniGlyph } from "./Glyph";
import { Stepper } from "./CartDrawer";
import { useCart } from "./CartProvider";

function TableScene({ list, catIndex, selectedId, onSelect }) {
  const pos = slots[catIndex % slots.length];
  return (
    <svg className="table-svg" viewBox="0 0 640 520" role="group" aria-label="میز انار؛ روی هر چیز بزن تا ببینی">
      <defs>
        <radialGradient id="tableLight" cx="42%" cy="34%" r="80%">
          <stop offset="0" stopColor="#7a2a3a" />
          <stop offset="0.55" stopColor="#4a1621" />
          <stop offset="1" stopColor="#260a10" />
        </radialGradient>
        <filter id="soft" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="7" /></filter>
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

      {list.map((it, i) => {
        const p = pos[i];
        if (!p) return null;
        const on = it.id === selectedId;
        const act = () => onSelect(it.id);
        return (
          <g key={it.id} transform={`translate(${p.x} ${p.y})`}>
            <g
              className={`table-item${on ? " is-on" : ""}`}
              style={{ "--d": `${i * 70}ms` }}
              role="button"
              tabIndex={0}
              aria-pressed={on}
              aria-label={`${it.name}، ${toman(it.price)}`}
              onClick={act}
              onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); act(); } }}
            >
              <circle r="92" fill="transparent" />
              <circle className="ring" r="88" fill="none" stroke="#f7efe2" strokeWidth="2.5" strokeDasharray="2 9" strokeLinecap="round" />
              <g className="glyph" transform={`rotate(${p.r}) scale(${(it.s || 1) * 1.22})`}><Glyph g={it.g} shadow /></g>
              <text className="tlabel" y="108" textAnchor="middle">{it.name}</text>
            </g>
          </g>
        );
      })}
    </svg>
  );
}

function Detail({ item }) {
  const { qty, add, setQty, setOpen } = useCart();
  const q = qty(item.id);
  const pair = item.pair ? byId[item.pair] : null;
  const [flash, setFlash] = useState(false);
  const timer = useRef();
  useEffect(() => () => clearTimeout(timer.current), []);

  const onAdd = () => {
    add(item.id);
    setFlash(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setFlash(false), 1400);
  };

  return (
    <div className="panel" aria-live="polite">
      {item.sig && <p className="sig"><span className="sig-dot" aria-hidden="true" />امضای انار</p>}
      <h3>{item.name}</h3>
      <p className="desc">{item.desc}</p>
      <p className="price">{toman(item.price)}</p>
      {q === 0 ? (
        <button type="button" className="btn btn-red btn-block" onClick={onAdd}>{flash ? "اضافه شد ✓" : "اضافه به سفارش"}</button>
      ) : (
        <div className="panel-q">
          <Stepper value={q} onChange={(n) => setQty(item.id, n)} label={item.name} />
          <button type="button" className="btn btn-outline" onClick={() => setOpen(true)}>مشاهده‌ی سفارش</button>
        </div>
      )}
      {pair && qty(pair.id) === 0 && (
        <button type="button" className="pair" onClick={() => add(pair.id)}>
          <MiniGlyph g={pair.g} size={44} />
          <span>کنارش بد نیست: <strong>{pair.name}</strong><small>{toman(pair.price)} · اضافه کن</small></span>
        </button>
      )}
    </div>
  );
}

export default function OrderStudio() {
  const [cat, setCat] = useState(categories[0].id);
  const [view, setView] = useState("table");
  const catIndex = categories.findIndex((c) => c.id === cat);
  const list = items.filter((i) => i.cat === cat);
  const [selectedId, setSelectedId] = useState(list[0].id);
  const selected = byId[selectedId]?.cat === cat ? byId[selectedId] : list[0];
  const { qty, add, setQty } = useCart();

  const pickCat = (id) => {
    setCat(id);
    setSelectedId(items.find((i) => i.cat === id).id);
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
            <button key={c.id} type="button" className="cat" aria-pressed={c.id === cat} onClick={() => pickCat(c.id)}>
              {c.label}
            </button>
          ))}
        </div>
        <div className="seg seg-small" role="group" aria-label="نحوه‌ی نمایش">
          <button type="button" aria-pressed={view === "table"} onClick={() => setView("table")}>روی میز</button>
          <button type="button" aria-pressed={view === "list"} onClick={() => setView("list")}>فهرست</button>
        </div>
      </div>
      <p className="cat-note">{categories[catIndex].note}</p>

      {view === "table" ? (
        <div className="stage">
          <div className="table-wrap" key={cat}>
            <TableScene list={list} catIndex={catIndex} selectedId={selected.id} onSelect={setSelectedId} />
          </div>
          <Detail key={selected.id} item={selected} />
        </div>
      ) : (
        <ul className="menu-list" key={cat}>
          {list.map((it, i) => {
            const q = qty(it.id);
            return (
              <li key={it.id} style={{ "--d": `${i * 50}ms` }}>
                <MiniGlyph g={it.g} />
                <div className="ml-main">
                  <div className="ml-head">
                    <h3>{it.name}</h3>
                    <span className="leader" aria-hidden="true" />
                    <span className="ml-price">{toman(it.price)}</span>
                  </div>
                  <p>{it.desc}{it.sig && <span className="sig-inline"> · امضای انار</span>}</p>
                </div>
                {q === 0 ? (
                  <button type="button" className="add-btn" onClick={() => add(it.id)} aria-label={`اضافه کردن ${it.name}`}>+</button>
                ) : (
                  <Stepper value={q} onChange={(n) => setQty(it.id, n)} label={it.name} />
                )}
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
