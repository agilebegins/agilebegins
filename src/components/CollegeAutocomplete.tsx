"use client";

import { useEffect, useId, useState } from "react";

export interface CollegeSelection {
  aisheCode: string;
  name: string;
  city: string;
  district: string;
  state: string;
  aliases: string;
  isVerifiedCollege: boolean;
}

type Props = {
  onChange: (college: CollegeSelection | null) => void;
  initialSelection?: CollegeSelection | null;
};

function isCollegeResult(value: unknown): value is Omit<CollegeSelection, "isVerifiedCollege"> {
  if (typeof value !== "object" || value === null) return false;
  const college = value as Record<string, unknown>;
  return (
    typeof college.aisheCode === "string" &&
    typeof college.name === "string" &&
    typeof college.city === "string" &&
    typeof college.district === "string" &&
    typeof college.state === "string" &&
    typeof college.aliases === "string"
  );
}

export default function CollegeAutocomplete({
  onChange,
  initialSelection = null,
}: Props) {
  const id = useId();
  const [query, setQuery] = useState(initialSelection?.name ?? "");
  const [results, setResults] = useState<Omit<CollegeSelection, "isVerifiedCollege">[]>([]);
  const [open, setOpen] = useState(false);
  const [manualEntry, setManualEntry] = useState(
    initialSelection?.isVerifiedCollege === false && Boolean(initialSelection.name)
  );
  const [selected, setSelected] = useState(Boolean(initialSelection?.name));
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const trimmedQuery = query.trim();
    if (manualEntry || selected || trimmedQuery.length < 2) return;

    const controller = new AbortController();
    let active = true;
    const timeout = window.setTimeout(async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await fetch(
          `/api/colleges?q=${encodeURIComponent(trimmedQuery)}`,
          { signal: controller.signal }
        );
        if (!response.ok) throw new Error("College search request failed.");

        const payload: unknown = await response.json();
        if (!Array.isArray(payload) || !payload.every(isCollegeResult)) {
          throw new Error("College search returned an invalid response.");
        }
        if (active) {
          setResults(payload);
          setOpen(true);
        }
      } catch (fetchError) {
        if (fetchError instanceof Error && fetchError.name === "AbortError") return;
        if (active) {
          setResults([]);
          setError("Campus search is temporarily unavailable. Please try again.");
        }
      } finally {
        if (active) setLoading(false);
      }
    }, 200);

    return () => {
      active = false;
      window.clearTimeout(timeout);
      controller.abort();
    };
  }, [manualEntry, query, selected]);

  function handleQueryChange(value: string) {
    setQuery(value);
    setSelected(false);
    setResults([]);
    setLoading(!manualEntry && value.trim().length >= 2);
    setError(null);
    setOpen(true);
    onChange(null);

    if (manualEntry) {
      onChange(
        value.trim()
          ? {
              aisheCode: "",
              name: value.trim(),
              city: "",
              district: "",
              state: "",
              aliases: "",
              isVerifiedCollege: false,
            }
          : null
      );
    }
  }

  function chooseCollege(
    college: Omit<CollegeSelection, "isVerifiedCollege">
  ) {
    setQuery(college.name);
    setSelected(true);
    setResults([]);
    setOpen(false);
    onChange({ ...college, isVerifiedCollege: true });
  }

  function startManualEntry() {
    setManualEntry(true);
    setSelected(false);
    setResults([]);
    setLoading(false);
    setOpen(false);
    onChange(
      query.trim()
        ? {
            aisheCode: "",
            name: query.trim(),
            city: "",
            district: "",
            state: "",
            aliases: "",
            isVerifiedCollege: false,
          }
        : null
    );
  }

  function returnToDirectory() {
    setManualEntry(false);
    setSelected(false);
    setQuery("");
    setResults([]);
    setLoading(false);
    setError(null);
    setOpen(false);
    onChange(null);
  }

  return (
    <div className="relative">
      <label
        htmlFor={id}
        className="mb-1.5 block font-label-mono-sm text-xs uppercase tracking-wide text-ink"
      >
        College / Campus
      </label>
      <input
        id={id}
        type="text"
        required
        value={query}
        onChange={(event) => handleQueryChange(event.target.value)}
        onFocus={() => setOpen(true)}
        autoComplete="off"
        role="combobox"
        aria-autocomplete="list"
        aria-expanded={open && !manualEntry && !selected}
        aria-controls={`${id}-listbox`}
        placeholder={manualEntry ? "Enter your campus name" : "Search all campuses"}
        className="w-full rounded border-2 border-border-dark bg-surface-canvas px-3 py-2.5 text-sm text-ink outline-none focus:ring-2 focus:ring-brand-blue"
      />

      {manualEntry ? (
        <div className="mt-2 flex items-center justify-between gap-3">
          <p className="text-xs text-on-surface-variant">
            This campus will be saved as unverified.
          </p>
          <button
            type="button"
            onClick={returnToDirectory}
            className="shrink-0 text-xs text-brand-blue underline underline-offset-2"
          >
            Search directory
          </button>
        </div>
      ) : (
        open &&
        !selected &&
        query.trim().length >= 2 && (
          <div className="absolute z-20 mt-2 w-full rounded border-2 border-border-dark bg-surface-canvas shadow-[4px_4px_0px_#000000]">
            {loading && (
              <p className="px-3 py-2 text-sm text-on-surface-variant" role="status">
                Searching all campuses…
              </p>
            )}
            {error && (
              <p className="px-3 py-2 text-sm text-red-700" role="alert">
                {error}
              </p>
            )}
            {!loading && !error && results.length === 0 && (
              <p className="px-3 py-2 text-sm text-on-surface-variant">
                No matching campus found.
              </p>
            )}
            {results.length > 0 && (
              <ul
                id={`${id}-listbox`}
                role="listbox"
                className="max-h-72 overflow-y-auto py-1"
              >
                {results.map((college, index) => (
                  <li key={`${college.aisheCode}-${index}`} role="presentation">
                    <button
                      type="button"
                      role="option"
                      aria-selected={false}
                      onClick={() => chooseCollege(college)}
                      className="w-full px-3 py-2 text-left transition-colors hover:bg-brand-lime/40 focus:bg-brand-lime/40 focus:outline-none"
                    >
                      <span className="block text-sm font-medium text-ink">
                        {college.name}
                      </span>
                      <span className="mt-0.5 block text-xs text-on-surface-variant">
                        {[college.city || college.district, college.state]
                          .filter(Boolean)
                          .join(", ")}
                        {" · "}
                        {college.aisheCode}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            )}
            <button
              type="button"
              onClick={startManualEntry}
              className="w-full border-t border-border-dark/20 px-3 py-2.5 text-left text-xs font-medium text-brand-blue hover:bg-brand-lime/30"
            >
              Can&apos;t find your campus? Add manually
            </button>
          </div>
        )
      )}
    </div>
  );
}
