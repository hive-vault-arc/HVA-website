"use client";

import { useEffect, useId, useRef, useState } from "react";

const defaultCategories = [
  ["All", "All categories"],
  ["Identity", "Brand Identity"],
  ["Packaging", "Packaging & Print"],
  ["Photography", "Photography"],
  ["Motion & 3D", "Motion & 3D"],
] as const;

export function WorkControls({ categories = defaultCategories, onSearch, onCategory }: {
  categories?: readonly (readonly [string, string])[];
  onSearch?: (value: string) => void;
  onCategory?: (value: string) => void;
} = {}) {
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const [category, setCategory] = useState("All categories");
  const root = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const searchButton = useRef<HTMLButtonElement>(null);
  const categoryButton = useRef<HTMLButtonElement>(null);
  const optionsId = useId();

  useEffect(() => {
    if (searchOpen) input.current?.focus();
  }, [searchOpen]);

  useEffect(() => {
    if (!menuOpen) return;
    function outside(event: PointerEvent) {
      if (!root.current?.contains(event.target as Node)) setMenuOpen(false);
    }
    function escape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMenuOpen(false);
        categoryButton.current?.focus();
      }
    }
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("keydown", escape);
    };
  }, [menuOpen]);

  function updateSearch(value: string) {
    setQuery(value);
    if (onSearch) onSearch(value.trim());
    else window.dispatchEvent(new CustomEvent("collection-search", { detail: value.trim() }));
  }

  function selectCategory(value: string) {
    setCategory(value);
    setMenuOpen(false);
    categoryButton.current?.focus();
    if (onCategory) onCategory(value);
    else window.dispatchEvent(new CustomEvent("collection-category", { detail: value }));
  }

  return <div className="work-controls" ref={root}>
    <div className={`work-search${searchOpen ? " work-search--open" : ""}`}>
      <button ref={searchButton} type="button" aria-label={searchOpen ? "Close search" : "Open search"} aria-expanded={searchOpen}
        onClick={() => {
          if (searchOpen) updateSearch("");
          setSearchOpen(!searchOpen); setMenuOpen(false);
        }}>
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5" stroke="currentColor" strokeWidth="1.8"/><path d="m16 16 5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/></svg>
      </button>
      {searchOpen && <>
        <input ref={input} type="search" aria-label="Search work" placeholder="Search work" value={query}
          onChange={event => updateSearch(event.target.value)}
          onKeyDown={event => { if (event.key === "Escape") {
            updateSearch(""); setSearchOpen(false); searchButton.current?.focus();
          } }} />
        {query && <button type="button" className="work-search__clear" aria-label="Clear and close search" onClick={() => {
          updateSearch(""); setSearchOpen(false); searchButton.current?.focus();
        }}>×</button>}
      </>}
    </div>
    <div className="work-category">
      <button ref={categoryButton} type="button" className="work-category__trigger" aria-label="Filter by category"
        aria-expanded={menuOpen} aria-controls={menuOpen ? optionsId : undefined} onClick={() => setMenuOpen(value => !value)}>
        {category === "All categories" ? "Category" : categories.find(([, value]) => value === category)?.[0]}
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m6 9 6 6 6-6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>
      </button>
      {menuOpen && <div id={optionsId} className="work-category__options" role="group" aria-label="Work categories">
        {categories.map(([label, value]) => <button key={value} type="button" aria-pressed={category === value}
          onClick={() => selectCategory(value)}>{label}<span className="work-category__selected" aria-hidden="true" /></button>)}
      </div>}
    </div>
  </div>;
}
