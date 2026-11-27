import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { COUNTRIES } from "./countries.data";

const findCountry = (text: string) =>
  COUNTRIES.find((country) => country.toLowerCase() === text.trim().toLowerCase());

/**
 * Searchable country picker. Unlike a native <select>, its list always opens
 * below the field. Submits as `country` and only accepts a name from the list.
 */
export const CountrySelect = ({ className, iconClass }: { className: string; iconClass: string }) => {
  const [value, setValue] = useState("");
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);

  const search = query.trim().toLowerCase();
  // Names that start with the search come first ("in" lists India before Argentina).
  const matches = COUNTRIES.filter((country) => country.toLowerCase().includes(search)).sort(
    (a, b) =>
      Number(b.toLowerCase().startsWith(search)) - Number(a.toLowerCase().startsWith(search)),
  );

  useEffect(() => {
    inputRef.current?.setCustomValidity(
      value && !findCountry(value) ? "Please select a country from the list" : "",
    );
  }, [value]);

  // form.reset() does not clear React state, so follow the form's reset event.
  useEffect(() => {
    const form = inputRef.current?.form;
    const clear = () => {
      setValue("");
      setQuery("");
      setOpen(false);
    };
    form?.addEventListener("reset", clear);
    return () => form?.removeEventListener("reset", clear);
  }, []);

  // Keep the highlighted option visible without scrolling the page.
  useEffect(() => {
    const list = listRef.current;
    const option = list?.children[active] as HTMLElement | undefined;
    if (!list || !option) return;
    if (option.offsetTop < list.scrollTop) list.scrollTop = option.offsetTop;
    const bottom = option.offsetTop + option.offsetHeight;
    if (bottom > list.scrollTop + list.clientHeight) list.scrollTop = bottom - list.clientHeight;
  }, [active, open]);

  const show = () => {
    if (open) return;
    setQuery("");
    setActive(Math.max(0, COUNTRIES.indexOf(value)));
    setOpen(true);
  };

  const select = (country: string) => {
    setValue(country);
    setOpen(false);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      if (!open) return show();
      const step = event.key === "ArrowDown" ? 1 : -1;
      setActive((index) => Math.min(Math.max(index + step, 0), matches.length - 1));
    } else if (event.key === "Enter" && open) {
      event.preventDefault();
      if (matches[active]) select(matches[active]);
    } else if (event.key === "Escape") {
      setOpen(false);
    }
  };

  return (
    <div className="relative">
      <input
        ref={inputRef}
        id="country"
        name="country"
        type="text"
        role="combobox"
        aria-expanded={open}
        aria-controls="country-list"
        aria-autocomplete="list"
        aria-activedescendant={open && matches[active] ? `country-${active}` : undefined}
        autoComplete="off"
        required
        placeholder="Select your country"
        value={value}
        onChange={(event) => {
          setValue(event.target.value);
          setQuery(event.target.value);
          setActive(0);
          setOpen(true);
        }}
        onFocus={show}
        onClick={show}
        onBlur={() => {
          setValue((text) => findCountry(text) ?? text);
          setOpen(false);
        }}
        onKeyDown={handleKeyDown}
        className={`${className} cursor-pointer pr-12`}
      />
      <span aria-hidden="true" className={iconClass}>
        public
      </span>
      <span
        aria-hidden="true"
        className={`material-symbols-outlined pointer-events-none absolute right-4 top-3.5 text-xl text-outline transition-transform ${open ? "rotate-180" : ""}`}
      >
        expand_more
      </span>

      {open && (
        <div className="absolute inset-x-0 top-full z-20 mt-2 overflow-hidden rounded-lg border border-outline-variant/60 bg-surface-container-lowest shadow-2xl shadow-on-surface/15">
          <ul ref={listRef} id="country-list" role="listbox" className="relative max-h-60 overflow-y-auto p-1">
            {matches.map((country, index) => (
              <li
                key={country}
                id={`country-${index}`}
                role="option"
                aria-selected={country === value}
                // Keeps focus on the input, so blur does not close the list first.
                onMouseDown={(event) => event.preventDefault()}
                onMouseMove={() => setActive(index)}
                onClick={() => select(country)}
                className={`flex cursor-pointer items-center justify-between gap-3 rounded-md px-3 py-2.5 font-body text-sm ${
                  index === active ? "bg-primary/10 text-primary" : "text-on-surface"
                }`}
              >
                {country}
                {country === value && (
                  <span aria-hidden="true" className="material-symbols-outlined text-base text-primary">
                    check
                  </span>
                )}
              </li>
            ))}
          </ul>
          {matches.length === 0 && (
            <p className="px-4 py-3 font-body text-sm text-on-surface-variant">No country found</p>
          )}
        </div>
      )}
    </div>
  );
};
