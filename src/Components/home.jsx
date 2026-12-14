import React, { useEffect, useRef, useState } from "react";
import {
  Plus,
  Search,
  Download,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  MapPin,
  X,
  Inbox,
  Sun,
  Zap,
  BatteryCharging,
  Layers,
  Cable,
  Building2,
  ExternalLink,
  LayoutGrid,
  List,
} from "lucide-react";
import Header from "./Header";
import { Metrics, Insights } from "./Metrics";
import {
  initialSuppliers,
  categories,
  classifications,
  locations,
} from "./catalog";
import "./home.css";

const filters = [
  ["category", "Category", categories],
  ["classification", "Classification", classifications],
  ["location", "Location", locations],
];
const fields = [
  ["companyName", "Company name"],
  ["email", "Company email", "email"],
  ["category", "Product category", categories],
  ["classification", "Classification", classifications],
  ["location", "Location", locations],
  ["website", "Website"],
  ["address", "Address", "textarea"],
  ["contactPerson", "Contact person"],
  [
    "account",
    "Contact channel",
    [
      "Wechat",
      "Whatsapp",
      "Messenger",
      "Viber",
      "Cellphone",
      "Telegram",
      "Skype",
    ],
  ],
  ["contactNumber", "Phone number", "tel"],
  ["contactEmail", "Contact email", "email"],
];
const symbols = {
  "Solar Panels": Sun,
  Inverters: Zap,
  Batteries: BatteryCharging,
  "Mounting Structures": Layers,
  "Solar Cables": Cable,
};
const date = (s, full = false) =>
  new Date(s.timestamp).toLocaleString("en-US", {
    timeZone: "Asia/Manila",
    month: "short",
    day: "numeric",
    year: "numeric",
    ...(full ? { hour: "numeric", minute: "2-digit" } : {}),
  });

function Company({ item }) {
  const Icon = symbols[item.category] || Building2;
  return (
    <span className="company">
      <span className={"symbol tone" + (item.id % 5)}>
        <Icon />
      </span>
      <span>{item.companyName}</span>
    </span>
  );
}

function exportCsv(items) {
  const cell = (value) =>
    '"' +
    String(value)
      .replace(/^[\s]*[=+@-]/, "'$&")
      .replaceAll('"', '""') +
    '"';
  const rows = [
    fields.map((f) => f[1]).concat("Date added (Manila)"),
    ...items.map((item) =>
      fields.map(([key]) => item[key]).concat(date(item, true)),
    ),
  ];
  const csv = rows.map((row) => row.map(cell).join(",")).join("\r\n");
  const link = document.createElement("a");
  link.href = URL.createObjectURL(
    new Blob(["\uFEFF", csv], { type: "text/csv;charset=utf-8" }),
  );
  link.download = "suppliers.csv";
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 1000);
}

function SupplierDialog({ supplier, onClose, onSave }) {
  const ref = useRef(null);
  useEffect(() => {
    const dialog = ref.current;
    dialog.showModal();
    return () => dialog.close();
  }, []);
  return (
    <dialog
      ref={ref}
      aria-labelledby="dialog-title"
      onCancel={onClose}
      onClick={(e) => {
        if (e.target === ref.current) onClose();
      }}
    >
      <div className="modal">
        <div className="modal-head">
          <h2 id="dialog-title">
            {supplier ? <Company item={supplier} /> : "Add supplier"}
          </h2>
          <button className="icon" aria-label="Close" onClick={onClose}>
            <X />
          </button>
        </div>
        {supplier ? (
          <>
            <dl>
              {fields.slice(1).map(([key, label]) => {
                const value = supplier[key];
                return (
                  <div key={key}>
                    <dt>{label}</dt>
                    <dd>
                      {value === "N/A" ? (
                        value
                      ) : key === "website" ? (
                        <a
                          href={value}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          {value} <ExternalLink />
                        </a>
                      ) : key === "email" || key === "contactEmail" ? (
                        <a href={"mailto:" + value}>{value}</a>
                      ) : key === "contactNumber" ? (
                        <a href={"tel:" + value}>{value}</a>
                      ) : (
                        value
                      )}
                    </dd>
                  </div>
                );
              })}
              <div>
                <dt>Date added</dt>
                <dd>{date(supplier, true)} · Manila</dd>
              </div>
            </dl>
          </>
        ) : (
          <form onSubmit={onSave}>
            <p>This demo keeps new suppliers until you refresh the page.</p>
            <div className="fields">
              {fields.map(([key, label, type]) => (
                <label key={key} className={key === "address" ? "wide" : ""}>
                  {label}
                  {Array.isArray(type) ? (
                    <select name={key}>
                      <option value="">Select {label.toLowerCase()}</option>
                      {type.map((v) => (
                        <option key={v}>{v}</option>
                      ))}
                    </select>
                  ) : type === "textarea" ? (
                    <textarea name={key} rows="2" />
                  ) : (
                    <input
                      type={type || "text"}
                      name={key}
                      required={key === "companyName"}
                      pattern={key === "companyName" ? ".*\\S.*" : undefined}
                    />
                  )}
                </label>
              ))}
            </div>
            <div className="actions">
              <button type="button" className="btn" onClick={onClose}>
                Cancel
              </button>
              <button className="btn primary">Add supplier</button>
            </div>
          </form>
        )}
      </div>
    </dialog>
  );
}

export default function Home() {
  const [data, setData] = useState(initialSuppliers);
  const [dark, setDark] = useState(false);
  const [insights, setInsights] = useState(false);
  const [grid, setGrid] = useState(false);
  const [query, setQuery] = useState("");
  const [selection, setSelection] = useState({});
  const [limit, setLimit] = useState(5);
  const [page, setPage] = useState(1);
  const [dialog, setDialog] = useState(null);
  const term = query.trim().toLowerCase();
  const matches = data.filter(
    (item) =>
      filters.every(
        ([key]) => !selection[key] || item[key] === selection[key],
      ) &&
      Object.values(item).some((value) =>
        String(value).toLowerCase().includes(term),
      ),
  );
  const start = (page - 1) * limit;
  const visible = matches.slice(start, start + limit);
  const pages = Math.max(1, Math.ceil(matches.length / limit));
  const clear = () => {
    setQuery("");
    setSelection({});
    setPage(1);
  };
  function save(e) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const item = Object.fromEntries(
      fields.map(([key]) => [key, form.get(key).trim() || "N/A"]),
    );
    if (item.website !== "N/A" && !/^https?:\/\//i.test(item.website))
      item.website = "https://" + item.website;
    setData([
      { ...item, id: Date.now(), timestamp: new Date().toISOString() },
      ...data,
    ]);
    clear();
    setInsights(false);
    setDialog(null);
  }
  return (
    <div className={dark ? "app dark" : "app"}>
      <Header
        {...{ dark, insights }}
        toggle={() => setDark(!dark)}
        onChange={setInsights}
      />
      <main className="wrap">
        <div className="intro">
          <div>
            <h1>{insights ? "Supplier insights" : "Supplier directory"}</h1>
            <p>
              {insights
                ? "See how your network is distributed across regions and products."
                : "Manage your supplier network and contact information."}
            </p>
          </div>
          <div className="actions">
            <button
              className="btn"
              disabled={!insights && !matches.length}
              onClick={() => exportCsv(insights ? data : matches)}
            >
              <Download />
              Export CSV
            </button>
            <button className="btn primary" onClick={() => setDialog("new")}>
              <Plus />
              Add supplier
            </button>
          </div>
        </div>
        <Metrics data={data} />
        {insights ? (
          <Insights data={data} />
        ) : (
          <section aria-label="Supplier list" className="panel directory">
            <div className="controls">
              <label className="search">
                <Search />
                <input
                  type="search"
                  placeholder="Search suppliers..."
                  aria-label="Search suppliers"
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    setPage(1);
                  }}
                />
              </label>
              <div className="filters">
                {filters.map(([key, label, options]) => (
                  <label
                    className={"select" + (selection[key] ? " selected" : "")}
                    key={key}
                  >
                    <select
                      aria-label={label}
                      value={selection[key] || ""}
                      onChange={(e) => {
                        setSelection({ ...selection, [key]: e.target.value });
                        setPage(1);
                      }}
                    >
                      <option value="">{label}</option>
                      {options.map((v) => (
                        <option key={v}>{v}</option>
                      ))}
                    </select>
                    <ChevronDown />
                  </label>
                ))}
              </div>
              <div className="switch">
                <button
                  aria-label="List view"
                  aria-pressed={!grid}
                  onClick={() => setGrid(false)}
                >
                  <List />
                </button>
                <button
                  aria-label="Grid view"
                  aria-pressed={grid}
                  onClick={() => setGrid(true)}
                >
                  <LayoutGrid />
                </button>
              </div>
            </div>
            {(query || Object.values(selection).some(Boolean)) && (
              <div className="results">
                <span role="status">{matches.length} matching suppliers</span>
                <button onClick={clear}>Clear filters</button>
              </div>
            )}
            {visible.length ? (
              <div className={grid ? "records grid" : "records"}>
                <div className="columns labels" aria-hidden="true">
                  <span>Company</span>
                  <span>Category</span>
                  <span>Classification</span>
                  <span>Location</span>
                  <span>Contact person</span>
                  <span>Date added</span>
                </div>
                {visible.map((item) => (
                  <button
                    className="columns row"
                    key={item.id}
                    onClick={() => setDialog(item)}
                  >
                    <Company item={item} />
                    <span className="category" title={item.category}>
                      {item.category}
                    </span>
                    <span className={"status " + item.classification}>
                      {item.classification}
                    </span>
                    <span className="location">
                      <MapPin />
                      {item.location}
                    </span>
                    <span className="person">
                      {item.contactPerson}
                      <small>{item.contactNumber}</small>
                    </span>
                    <span className="date">{date(item)}</span>
                    <ChevronRight className="open" aria-label="View details" />
                  </button>
                ))}
              </div>
            ) : (
              <div className="empty">
                <Inbox />
                <h2>No matching suppliers</h2>
                <p>Try another name or clear your filters.</p>
              </div>
            )}
            <footer>
              <span aria-live="polite">
                Showing{" "}
                <b>
                  {matches.length ? start + 1 : 0}–{start + visible.length}
                </b>{" "}
                of <b>{matches.length}</b> suppliers
              </span>
              <label>
                Rows per page
                <select
                  value={limit}
                  onChange={(e) => {
                    setLimit(Number(e.target.value));
                    setPage(1);
                  }}
                >
                  {[5, 10, 20, 50, 100, 1000].map((n) => (
                    <option key={n}>{n}</option>
                  ))}
                </select>
              </label>
              <div className="pager">
                <button
                  disabled={page === 1}
                  aria-label="Previous page"
                  onClick={() => setPage(page - 1)}
                >
                  <ChevronLeft />
                </button>
                <strong aria-current="page">{page}</strong>
                <button
                  disabled={page === pages}
                  aria-label="Next page"
                  onClick={() => setPage(page + 1)}
                >
                  <ChevronRight />
                </button>
              </div>
            </footer>
          </section>
        )}
      </main>
      {dialog && (
        <SupplierDialog
          supplier={dialog === "new" ? null : dialog}
          onClose={() => setDialog(null)}
          onSave={save}
        />
      )}
    </div>
  );
}
