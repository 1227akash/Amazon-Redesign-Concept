"use strict";
const $ = (s) => document.querySelector(s);
const icons = {
  cart: "M2 3h3l3 13h11l3-10H6 M10 20a1 1 0 1 1-2 0 1 1 0 1 1 2 0M20 20a1 1 0 1 1-2 0 1 1 0 1 1 2 0",
  heart: "M12 21 3 12C-3 4 7 0 12 6 17 0 27 4 21 12Z",
  search: "M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0M15 15l6 6",
  pin: "M12 22S4 14 4 9a8 8 0 1 1 16 0c0 5-8 13-8 13ZM15 9a3 3 0 1 1-6 0 3 3 0 1 1 6 0",
  home: "M2 11 12 2l10 9 M5 9v12h5v-7h4v7h5V9",
  user: "M16 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0 M4 21a8 7 0 0 1 16 0Z",
  menu: "M3 5h18M3 12h18M3 19h18",
  tag: "M3 3h9l10 10-9 9L3 12ZM8 7h.2v.2H8Z",
  truck:
    "M2 17V5h13v12H8M15 9h4l3 5v3h-2M8 18a2 2 0 1 1-4 0 2 2 0 1 1 4 0M20 18a2 2 0 1 1-4 0 2 2 0 1 1 4 0",
  shield: "M12 2 3 6v5q1 8 9 11 8-3 9-11V6ZM8 12l3 3 5-6",
  bolt: "M14 2 4 14h7l-1 8 10-13h-7Z",
};
const icon = (k) =>
  `<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"><path d="${icons[k]}"/></svg>`;
const catalog = [
  [
    "scarf",
    "Kate Spade",
    "Book Haul Silk Square Scarf",
    7599,
    "Fashion",
    "Multi",
    "A silk square with a book print. Fold it diagonally to wear at the neck or knot it around a bag.",
  ],
  [
    "red",
    "Lino Perros",
    "Floral Printed Scarf",
    389,
    "Fashion",
    "Ruby",
    "A lightweight floral scarf with a fine fringe.",
  ],
  [
    "wool",
    "SYGA",
    "Winter Wool Scarf",
    499,
    "Fashion",
    "Rose check",
    "A brushed wool scarf with a wide check and soft fringe.",
  ],
  [
    "ivory",
    "Pashmoda",
    "Classic Solid Stole",
    749,
    "Fashion",
    "Ivory",
    "A soft wrap with a warm ivory finish.",
  ],
  [
    "teal",
    "Van Heusen",
    "Paisley Printed Scarf",
    629,
    "Fashion",
    "Teal",
    "A fine paisley pattern with a contrast border.",
  ],
  [
    "mug",
    "HydroJug",
    "Traveler 40 oz Water Bottle with Handle & Flip Straw",
    3199,
    "Home",
    "Blush pink",
    "An insulated travel tumbler with a wide handle and a folding straw.",
  ],
  [
    "bag",
    "Lino Perros",
    "Everyday Satchel",
    1899,
    "Fashion",
    "Chestnut",
    "A structured handbag with two short handles.",
  ],
  [
    "audio",
    "Studio",
    "Over-Ear Headphones",
    2299,
    "Electronics",
    "Graphite",
    "Padded ear cups and an adjustable headband.",
  ],
  [
    "pot",
    "Hearth",
    "Enamel Dutch Oven",
    2499,
    "Home",
    "Cherry",
    "A lidded casserole for slow cooking.",
  ],
  [
    "scent",
    "Maison",
    "Amber Eau de Parfum",
    999,
    "Beauty",
    "Amber",
    "Warm amber with a hint of spice.",
  ],
  [
    "blender",
    "Kitchen Pro",
    "Countertop Blender",
    2899,
    "Appliances",
    "Black",
    "A clear mixing jar with a rotary speed dial.",
  ],
  [
    "gym",
    "Core",
    "Training Dumbbell",
    849,
    "Sports",
    "Steel",
    "A single weight with a textured grip.",
  ],
  [
    "books",
    "Library",
    "Hardcover Classics",
    599,
    "Books",
    "Two volumes",
    "A matching pair of clothbound editions.",
  ],
  [
    "winter",
    "North",
    "Fair Isle Sweater",
    1499,
    "Fashion",
    "Berry",
    "A winter knit with a patterned yoke.",
  ],
  [
    "dress",
    "Studio",
    "Pleated Midi Dress",
    1299,
    "Fashion",
    "Wine",
    "A flowing long sleeve dress with a fitted waist.",
  ],
  [
    "knit",
    "North",
    "One Shoulder Knit",
    899,
    "Fashion",
    "Cream",
    "An asymmetric knit with a relaxed fit.",
  ],
  [
    "denim",
    "Studio",
    "Wide Leg Jeans",
    1199,
    "Fashion",
    "Blue",
    "A high rise cut in washed denim.",
  ],
].map(([id, brand, name, price, cat, color, description], i) => ({
  id,
  brand,
  name,
  price,
  cat,
  color,
  description,
  rating: [4.4, 4.3, 4.5, 4.4, 4.2, 4.7][i % 6],
  wrap: i < 5,
}));
const find = (id) => catalog.find((p) => p.id === id);
const money = (n) => "₹" + n.toLocaleString("en-IN");
const btn = (action, label, cls = "", aria = "") =>
  `<button data-act="${action}" class="${cls}" ${aria ? 'aria-label="' + aria + '"' : ""}>${label}</button>`;
const img = (p) => `<img alt="${p.name}" src="assets/${p.id}.webp">`;
const join = (a) => a.join("");
const categories = [
  "Fashion",
  "Home",
  "Electronics",
  "Beauty",
  "Appliances",
  "Sports",
  "Books",
];
const slides = [
  [
    "hero",
    "amazon fashion   /   collection 01",
    "The Winter Edit",
    "Soft knits and scarves in rich winter colours.",
    "shop:Fashion",
  ],
  [
    "mug",
    "Home & Kitchen",
    "HydroJug Traveler",
    "Blush pink · 40 oz",
    "item:mug",
  ],
  [
    "silk",
    "Accessories",
    "Scarves & Wraps",
    "Silk, wool and everyday prints",
    "shop:Scarves",
  ],
];
let route = "home",
  slide = 0,
  qty = 1,
  area = "",
  sort = 0,
  filter = 0,
  query = "",
  timer,
  checkout = {},
  orders = [],
  cart = {},
  saved = new Set(),
  speed = 0;
const count = (b) => Object.values(b).reduce((a, b) => a + b, 0);
const total = (b) =>
  Object.keys(b).reduce((a, id) => a + b[id] * find(id).price, 0);
const selected = new Set();
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
const catalogPrice = (p) => Math.ceil(p.price * 1.25);
function compareButton(p) {
  const active = selected.has(p.id);
  return btn(
    "pick:" + p.id,
    active ? "✓ Selected" : "+ Compare",
    "pick" + (active ? " active" : ""),
    (active ? "Remove from comparison " : "Compare ") + p.name,
  );
}
function updateTray() {
  const active =
    selected.size && !["cart", "review", "profile", "orders"].includes(route);
  document.body.classList.toggle("comparing", !!active);
  $("#tray").hidden = !active;
  $("#tray").innerHTML = active
    ? `<div>${join([...selected].map((id) => btn("pick:" + id, img(find(id)) + "×", "mini", "Remove " + find(id).name)))}</div>${btn("compare", "Compare (" + selected.size + ")", "pill dark")}${btn("clear", "×", "dismiss", "Clear comparison")}`
    : "";
}
function comparison() {
  if (selected.size < 2) return toast("Select one more product");
  const list = [...selected].map(find);
  const low = Math.min(...list.map((p) => p.price));
  modal(
    "Compare products",
    `<div class="compare c${list.length}">${join(list.map((p) => `<div>${btn("item:" + p.id, img(p), "", "Open " + p.name)}<b>${p.brand} ${p.name}</b><strong>${money(p.price)}</strong><small>${p.price === low ? "Lowest price" : money(p.price - low) + " more"}</small><span>${stars(p)}</span><span>${p.color}</span>${btn("item:" + p.id, "View", "pill dark")}${btn("pick:" + p.id, "Remove", "link")}</div>`))}</div><p>All prices include tax. Standard delivery is free for these sample items.</p>`,
  );
}
function enterStudio() {
  modal(
    "Traveler Studio",
    `<div class="stage blush"><canvas tabindex="0" aria-label="Drag or use arrow keys to rotate the tumbler"></canvas></div>
 <div class="between controls">${btn("rotate", "Rotate", "soft")}${btn("closer", "Zoom +", "soft")}${btn("reset", "Reset", "soft")}</div>
 <div class="row finishes">${["Blush", "Sage", "Slate"].map((label, i) => btn("color:" + i, label, "soft" + (i === 0 ? " active" : ""))).join("")}</div>
 <p><small>Drag to rotate. Colours are previews. The demo cart uses blush pink.</small></p>${btn("add:mug", icon("cart") + " Add to Cart · " + money(qty * find("mug").price), "pill wide")}`,
  );
  try {
    window.showModel($("canvas"));
  } catch {
    $(".stage").innerHTML = img(find("mug"));
    $(".controls").remove();
    $(".finishes").remove();
    $("dialog p").textContent = "3D needs WebGL. Here is the product photo.";
  }
}
function budgetSearch(input) {
  let q = input
    .toLowerCase()
    .replace(/,/g, "")
    .replace(/scarves/g, "scarf")
    .replace(/women[’']?s?/g, "");
  const m = q.match(
    /\b(under|below|up to|upto|max)\s*(?:rs\.?|₹|inr)?\s*(\d+)/,
  );
  const max = m
    ? Number(m[2]) - Number(["under", "below"].includes(m[1]))
    : Infinity;
  if (m) q = q.replace(m[0], "");
  return {
    max,
    words: q
      .replace(/\b(show|find|me|a|some|for|please)\b/g, " ")
      .trim()
      .split(/\s+/),
  };
}
function priceTrend(p) {
  const values = [
    catalogPrice(p),
    Math.round(p.price * 1.1),
    Math.round(p.price * 1.15),
    p.price,
  ];
  const pts = values.map((n, i) => [
    10 + 90 * i,
    75 - (60 * (n - p.price)) / (values[0] - p.price),
  ]);
  modal(
    "Price history",
    `<p>${p.brand} ${p.name}</p><svg class="trend" viewBox="0 0 290 90" aria-hidden="true"><polyline points="${pts.join(" ")}" fill="none" stroke="currentColor" stroke-width="3"/>${join(pts.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" fill="currentColor"/>`))}</svg><div class="between">${join(values.map((n, i) => `<div><small>${["Week 1", "Week 2", "Week 3", "Today"][i]}</small><br><b>${money(n)}</b></div>`))}</div><p>Illustrative prices for this prototype. No live price data.</p>`,
  );
}
function handleExtras(op, id, b) {
  if (op === "theme") {
    const night = document.body.classList.toggle("night");
    b.textContent = night ? "☀" : "☾";
    b.setAttribute("aria-label", night ? "Light mode" : "Dark mode");
    return true;
  }
  if (op === "pick" || op === "clear") {
    const inCompare = !!$("dialog[open] .compare");
    if (op === "clear") selected.clear();
    else if (selected.has(id)) selected.delete(id);
    else if (selected.size < 3) selected.add(id);
    else {
      toast("Compare up to 3 products");
      return true;
    }
    document.querySelectorAll("main .pick").forEach((el) => {
      el.outerHTML = compareButton(find(el.dataset.act.split(":")[1]));
    });
    updateTray();
    if (inCompare) {
      $("dialog").close();
      if (selected.size >= 2) comparison();
    } else
      document
        .querySelector('main [data-act="' + b.dataset.act + '"]')
        ?.focus({ preventScroll: true });
    return true;
  }
  if (op === "compare") {
    comparison();
    return true;
  }
  if (op === "trend") {
    priceTrend(find(id));
    return true;
  }
  if (op === "focus") {
    modal(
      find(id).brand,
      `<div class="focusView">${img(find(id))}<h2>${find(id).name}</h2><p>${find(id).description}</p>${btn("add:" + id, "Add to Cart · " + money(qty * find(id).price), "pill wide")}</div>`,
    );
    return true;
  }
  if (["color", "rotate", "closer", "reset"].includes(op)) {
    window.studioControl?.(op, Number(id), b);
    return true;
  }
  if (op === "sample") {
    query = "scarves under ₹1000";
    go("search");
    return true;
  }
  if (op === "goto") {
    slide = Number(id);
    $(".hero").innerHTML = hero();
    return true;
  }
  if (op === "standard") {
    speed = 0;
    render(false);
    return true;
  }
  return false;
}
let heroMotion;
document.addEventListener("pointermove", (event) => {
  if (event.pointerType !== "mouse" || reduced.matches) return;
  const hero = event.target.closest(".hero");
  if (!hero) return;
  const box = hero.getBoundingClientRect();
  const x = (event.clientX - box.left) / box.width - 0.5,
    y = (event.clientY - box.top) / box.height - 0.5;
  const art = hero.querySelector("img");
  const start = getComputedStyle(art).transform;
  heroMotion?.cancel();
  heroMotion = art.animate(
    [
      { transform: start },
      {
        transform: "scale(1.045) translate(" + x * 12 + "px," + y * 10 + "px)",
      },
    ],
    { duration: 320, fill: "forwards", easing: "ease-out" },
  );
});

function header() {
  $("header").innerHTML = `<div class="top">
 ${btn("home", "amazon<small>.in</small>", "logo", "Amazon concept home")}<span class="demo">Concept</span>
 ${btn("location", icon("pin") + " " + (area || "Select delivery location"), "location")}
 <form><input type="search" aria-label="Search products" maxlength="64" placeholder="Search products or try scarves under ₹1000" autocomplete="off"><button aria-label="Search">${icon("search")}</button></form>
 ${btn("profile", "Hello, Guest<br><b>Account & Lists</b>", "desk")}
 ${btn("orders", "Returns<br><b>& Orders</b>", "desk")}
 ${btn("theme", document.body.classList.contains("night") ? "☀" : "☾", "theme", document.body.classList.contains("night") ? "Light mode" : "Dark mode")}${btn("cart", icon("cart") + " <b>" + count(cart) + "</b>", "", "Cart, " + count(cart) + " items")}</div>
 <div class="sub">${btn("menu", icon("menu") + " All")}${btn("shop:Deals", "Today’s Deals")}${join(categories.map((c) => btn("shop:" + c, c === "Home" ? "Home & Kitchen" : c)))}${btn("saved", "Wishlist")}</div>`;
  updateTray();
  $("nav").innerHTML = join(
    [
      ["home", "home", "Home"],
      ["profile", "user", "You"],
      ["shop:Deals", "tag", "Deals"],
      ["cart", "cart", "Cart (" + count(cart) + ")"],
      ["menu", "menu", "Menu"],
    ].map(([a, i, l]) => btn(a, icon(i) + l, route === a ? "active" : "")),
  );
  if (route === "search") $("input").value = query;
}
function hero() {
  const [art, label, title, desc, target] = slides[slide];
  return `<img src="assets/${art}.webp" alt=""><b>${label}</b><h1>${title}</h1><p>${desc}</p>${btn(target, "Shop now　→", "pill rust")}
 <div class="dots">${join(slides.map((v, i) => btn("goto:" + i, "", slide === i ? "current" : "", "Show " + v[2])))}</div>
 ${btn("prev", "‹", "arrow", "Previous collection")}${btn("next", "›", "arrow next", "Next collection")}`;
}
const heart = (p) =>
  btn(
    "save:" + p.id,
    icon("heart"),
    "heart" + (saved.has(p.id) ? " on" : ""),
    saved.has(p.id) ? "Remove from wishlist" : "Save to wishlist",
  );
const stars = (p) =>
  `<small>${p.rating} <span class="star">★★★★☆</span></small>`;
const add = (p) => btn("add:" + p.id, icon("cart") + " Add to Cart", "pill");
function cards(list) {
  if (!list.length)
    return `<div class="panel"><h2>No matches</h2><p>Try “scarf” or “bottle”, or browse the full collection.</p>${btn("shop:All", "Shop all", "pill")}</div>`;
  return (
    '<div class="grid">' +
    join(
      list.map(
        (
          p,
        ) => `<article class="panel card">${heart(p)}${btn("item:" + p.id, img(p) + "<b>" + p.brand + " " + p.name + "</b>", "open")}
 ${stars(p)}<div class="price">${money(p.price)}</div>${add(p)}${compareButton(p)}</article>`,
      ),
    ) +
    "</div>"
  );
}
const heading = (name, a) =>
  `<div class="between section"><h2>${name}</h2>${btn(a, "Shop all　›", "link")}</div>`;
function home() {
  return `<section class="hero">${hero()}</section>${heading("Shop by category", "shop:All")}
 <div class="strip">${join(["scarf", "bag", "pot", "scent", "audio", "blender", "gym", "books"].map((id, i) => btn("shop:" + ["Scarves", "Fashion", "Home", "Beauty", "Electronics", "Appliances", "Sports", "Books"][i], img(find(id)) + ["Scarves", "Fashion", "Home", "Beauty", "Electronics", "Appliances", "Sports", "Books"][i], "tile")))}</div>
 <div class="promos">${join(
   [
     ["shop:Deals", "deals", "Today’s Deals", "Picks under ₹1,000"],
     ["shop:Fashion", "pair", "New in Fashion", "Bags and accessories"],
     ["item:mug", "mug", "HydroJug Traveler", "Explore the 40 oz tumbler"],
   ].map(([a, i, t, d]) =>
     btn(
       a,
       `<img alt="" src="assets/${i}.webp"><h2>${t}</h2><small>${d}</small><span class="pill rust">Shop now　›</span>`,
       "promo",
     ),
   ),
 )}</div>
 <div class="guide between"><div><b>Shopping on a budget?</b><br><small>Search by product and price in one step.</small></div>${btn("sample", icon("search") + " Scarves under ₹1,000", "soft")}</div>
 ${heading("Discover this season", "shop:All")}${cards(["winter", "scarf", "mug", "audio", "dress"].map(find))}
 ${heading("Scarves & Wraps", "shop:Scarves")}${cards(catalog.slice(0, 5))}`;
}
function listing(c) {
  const { words, max } = budgetSearch(query);
  let list = catalog.filter((p) =>
    route === "search"
      ? p.price <= max &&
        words.every((w) =>
          [
            p.name,
            p.brand,
            p.cat,
            p.color,
            p.id,
            p.description,
            p.wrap ? "scarf wraps" : "",
          ]
            .join(" ")
            .toLowerCase()
            .includes(w),
        )
      : c === "All" ||
        p.cat === c ||
        (c === "Scarves" && p.wrap) ||
        (c === "Deals" && p.price < 1000),
  );
  if (filter)
    list = list.filter((p) =>
      filter === 1 ? p.price < 1000 : p.rating >= 4.5,
    );
  if (sort)
    list.sort((a, b) =>
      sort === 1
        ? a.price - b.price
        : sort === 2
          ? b.price - a.price
          : b.rating - a.rating,
    );
  const select = (id, opts, v) =>
    `<select aria-label="${id}" id="${id}">${join(opts.map((l, i) => `<option ${v === i ? "selected" : ""}>${l}</option>`))}</select>`;
  return `<div class="banner"><h1>${c === "Scarves" ? "Women’s Scarves & Wraps" : c === "Deals" ? "Deals under ₹1,000" : c === "All" ? "All products" : c || "Search results"}</h1></div>
 <div class="row filters"><b>${list.length} results</b>${select("Filter", ["All items", "Under ₹1,000", "4.5 stars & up"], filter)}${select("Sort", ["Featured", "Price ↑", "Price ↓", "Top rated"], sort)}</div>${cards(list)}`;
}
const counter = (n, id = "") =>
  `<span class="qty">${btn("minus:" + id, "−", "", "Decrease quantity")}${n}${btn("plus:" + id, "+", "", "Increase quantity")}</span>`;
function product(p) {
  const group = p.wrap ? "Scarves" : p.cat;
  return `<div class="crumb">${btn("home", "Home")}　›　${btn("shop:" + group, group === "Home" ? "Home & Kitchen" : group)}　›　${p.brand}</div>
 <div class="product"><section class="media">${img(p)}${heart(p)}${btn("zoom:" + p.id, icon("search") + " Zoom", "pill")}${p.id === "mug" ? btn("model", "View in 3D", "pill model") : ""}</section>
 <div class="info"><div class="between"><span class="brand">${p.brand}</span>${stars(p)}</div>
 <h1>${p.brand} ${p.name}</h1><b class="mobilePrice">${money(p.price)} <small> · Free delivery</small></b><p>${p.description}</p><div class="row tools">${compareButton(p)}${btn("focus:" + p.id, "Focus view", "soft")}</div><hr>
 <b>Colour</b>　${p.color}
 ${p.wrap ? '<p>Explore other scarves</p><div class="swatches">' + join(catalog.slice(0, 5).map((t) => btn("item:" + t.id, img(t), t === p ? "active" : ""))) + "</div>" : ""}
 </div>
 <aside class="panel buy"><strong>${money(p.price)}</strong>　<del>${money(catalogPrice(p))}</del><br>${btn("trend:" + p.id, "Sample price history　↗", "link history")}<p class="green"><b>In stock</b> · Includes taxes</p>
 <p>FREE delivery <b>in 3 days</b><br>Express delivery tomorrow for ₹99</p>
 ${btn("location", icon("pin") + " " + (area || "Select delivery location"), "link")}<hr>
 <div class="between">Quantity ${counter(qty)}</div>
 <div class="actions">${add(p)}${btn("buy:" + p.id, icon("bolt") + " Buy Now", "pill dark")}</div>
 <p><small>Demo checkout · No payment required</small></p></aside></div>
 <div class="features"><div class="panel">${icon("truck")} Free delivery</div><div class="panel">${icon("shield")} 30-day returns</div><div class="panel">${icon("tag")} Price includes tax</div></div>
 ${heading("You may also like", "shop:All")}${cards(catalog.filter((x) => x !== p).slice(0, 5))}`;
}
function lines(b, edit = false) {
  return join(
    Object.keys(b).map((id) => {
      const p = find(id);
      return `<section class="line">${img(p)}<div><h3>${p.brand} ${p.name}</h3><p>${money(p.price)} × ${b[id]}　<b>${money(b[id] * p.price)}</b></p>
 ${edit ? '<div class="row">' + counter(b[id], id) + btn("remove:" + id, "Remove", "link") + "</div>" : ""}</div></section>`;
    }),
  );
}
function basket(review) {
  if (review && fromCart) checkout = { ...cart };
  const b = review ? checkout : cart;
  if (!count(b)) return empty("Your cart is empty");
  return `<div class="columns"><div class="panel"><h1>${review ? "Review demo order" : "Shopping Cart"}</h1>${lines(b, !review)}<p class="green">${money(Object.keys(b).reduce((sum, k) => sum + (catalogPrice(find(k)) - find(k).price) * b[k], 0))} below the sample list price</p>
 ${review ? `<hr><h3>Delivery</h3><p>${btn("location", area || "Demo location · Change", "link")}</p><select id="Delivery" aria-label="Delivery"><option>Standard · 3 days · Free</option><option ${speed ? "selected" : ""}>Express · Tomorrow · ₹99</option></select>${speed ? btn("standard", "Save ₹99 with standard delivery", "link shipping") : ""}<p>Payment simulation only. No money will be charged.</p>` : btn("shop:All", "Continue shopping", "link")}</div>
 <aside class="panel"><h2>Order summary</h2><p>${count(b)} item(s)　${money(total(b))}</p><p>Delivery　${review && speed ? "₹99" : "Free"}</p><hr><h2>Total　${money(total(b) + (review && speed ? 99 : 0))}</h2><br>${btn(review ? "confirm" : "review", review ? "Place demo order" : "Proceed to checkout", "pill wide")}</aside></div>`;
}
const empty = (t) =>
  `<div class="panel"><h2>${t}</h2><br>${btn("home", "Explore products", "pill")}</div>`;
const orderStages = [
  "Order placed",
  "Shipped",
  "Out for delivery",
  "Delivered",
];

// Keep the same track in the DOM so only this parcel travels to the next stop.
async function advanceOrder(button, order) {
  if (
    !order ||
    order.stage >= 3 ||
    button.getAttribute("aria-disabled") === "true"
  )
    return;
  const card = button.closest("section");
  const steps = card.querySelector(".steps");
  const next = ++order.stage;
  button.setAttribute("aria-disabled", "true");
  steps.dataset.stage = next;
  const movement = steps
    .getAnimations({ subtree: true })
    .find((animation) => animation.transitionProperty === "transform");
  if (movement) await movement.finished.catch(() => {});
  if (!card.isConnected) return;
  steps.children[next - 1].removeAttribute("aria-current");
  const marker = steps.children[next];
  marker.classList.add("done");
  marker.setAttribute("aria-current", "step");
  card.querySelector("h2").textContent = orderStages[next];
  button.removeAttribute("aria-disabled");
  if (next === 3) {
    button.dataset.act = "home";
    button.textContent = "Continue shopping";
  }
}
function tracking() {
  if (!orders.length) return empty("No demo orders yet");
  return (
    "<h1>Your Orders</h1>" +
    join(
      orders.map(
        ({ items, stage, fee }, i) =>
          `<section class="panel section"><h2 aria-live="polite">${orderStages[stage]}</h2><p>Demo order #${orders.length - i} · ${fee ? "Express" : "Standard"} · ${money(total(items) + fee)}</p><ol class="steps" data-stage="${stage}" aria-label="Delivery progress">${join(["Placed", "Shipped", "On the way", "Delivered"].map((label, i) => `<li ${i === stage ? 'aria-current="step"' : ""} class="${i <= stage ? "done" : ""}">${label}</li>`))}</ol>${lines(items)}${stage < 3 ? btn("advance:" + i, "Simulate next update", "pill dark") : btn("home", "Continue shopping", "pill")}</section>`,
      ),
    )
  );
}
function render(reset = true) {
  header();
  const [view, id] = route.split(":");
  const screens = {
    home,
    shop: () => listing(id),
    search: () => listing(),
    item: () => product(find(id)),
    cart: () => basket(false),
    review: () => basket(true),
    orders: tracking,
    saved: () =>
      saved.size
        ? "<h1>Wishlist</h1><br>" + cards([...saved].map(find))
        : empty("Your wishlist is empty"),
    profile: () =>
      `<div class="panel"><h1>Hello, Guest</h1><p>Demo session · Your selections clear on reload.</p>${btn("orders", "Your Orders", "pill")}<br>${btn("saved", "Wishlist", "pill dark")}</div>`,
  };
  document.body.dataset.product = view === "item" ? id : "";
  $("main").innerHTML = screens[view]();
  if (reset) {
    scrollTo(0, 0);
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches)
      $("main").animate(
        [
          { opacity: 0.6, transform: "translateY(6px)" },
          { opacity: 1, transform: "none" },
        ],
        { duration: 260 },
      );
  }
}
function go(a) {
  route = a;
  qty = 1;
  filter = sort = 0;
  history.pushState({ route, query }, "", "#" + a);
  render();
}
function modal(title, html) {
  $("dialog").innerHTML =
    `<div class="between"><h2>${title}</h2>${btn("close", "×", "soft", "Close")}</div>${html}`;
  $("dialog").showModal();
}
function toast(msg) {
  clearTimeout(timer);
  $("output").textContent = msg;
  timer = setTimeout(() => ($("output").textContent = ""), 1800);
}
let fromCart = false;
document.addEventListener("click", (e) => {
  const b = e.target.closest("[data-act]");
  if (!b) return;
  const a = b.dataset.act,
    [op, id] = a.split(":");
  if (handleExtras(op, id, b)) return;
  $("dialog").close();
  $("output").textContent = "";
  switch (op) {
    case "close":
      return;
    case "next":
    case "prev":
      slide = (slide + (op === "next" ? 1 : 2)) % 3;
      $(".hero").innerHTML = hero();
      return;
    case "menu":
      return modal(
        "Explore",
        join(
          ["All", "Scarves", ...categories, "Deals"].map((c) =>
            btn("shop:" + c, c, "soft wide"),
          ),
        ) + btn("orders", "Orders", "pill wide"),
      );
    case "location":
      return modal(
        "Delivery location",
        "<p>Select a sample area. No address is needed.</p>" +
          join(
            ["Central", "North", "West"].map((z) =>
              btn("zone:" + z, z + " · Demo", "soft wide"),
            ),
          ),
      );
    case "zone":
      area = id + " · Demo";
      break;
    case "model":
      return enterStudio();
    case "zoom":
      return modal(find(id).name, img(find(id)));
    case "save":
      saved.has(id) ? saved.delete(id) : saved.add(id);
      toast(saved.has(id) ? "Saved to wishlist" : "Removed from wishlist");
      break;
    case "plus":
    case "minus": {
      const n = Math.min(
        9,
        Math.max(1, (id ? cart[id] : qty) + (op === "plus" ? 1 : -1)),
      );
      if (id) cart[id] = n;
      else qty = n;
      break;
    }
    case "remove":
      delete cart[id];
      break;
    case "add": {
      const n = route === "item:" + id ? qty : 1;
      if ((cart[id] || 0) + n > 9) return toast("Maximum 9 per product");
      cart[id] = (cart[id] || 0) + n;
      header();
      if (!reduced.matches)
        $('header [data-act="cart"]').animate(
          [
            { transform: "scale(1)" },
            { transform: "scale(1.32)", color: "#ffd327" },
            { transform: "scale(1)" },
          ],
          { duration: 430 },
        );
      return modal(
        "Added to Cart",
        lines({ [id]: n }) +
          btn("cart", "View Cart (" + count(cart) + ")", "pill wide") +
          btn("close", "Continue shopping", "soft wide"),
      );
    }
    case "buy":
    case "review":
      fromCart = op === "review";
      checkout = fromCart ? { ...cart } : { [id]: qty };
      speed = 0;
      return go("review");
    case "confirm":
      if (!count(checkout)) return;
      orders.unshift({ items: checkout, stage: 0, fee: speed * 99 });
      checkout = {};
      if (fromCart) cart = {};
      return go("orders");
    case "advance":
      return advanceOrder(b, orders[id]);
    default:
      return go(a);
  }
  render(false);
});
document.addEventListener("change", (e) => {
  const n = e.target.selectedIndex;
  if (e.target.id === "Delivery") speed = n;
  else if (e.target.id === "Filter") filter = n;
  else if (e.target.id === "Sort") sort = n;
  else return;
  render(false);
});
document.addEventListener("submit", (e) => {
  e.preventDefault();
  query = $("input").value.trim();
  go(query ? "search" : "shop:All");
});
window.onpopstate = (e) => {
  route = e.state?.route || "home";
  query = e.state?.query || "";
  qty = 1;
  filter = sort = 0;
  $("dialog").close();
  render();
};
const hash = location.hash.slice(1);
if (
  catalog.some((p) => "item:" + p.id === hash) ||
  [...categories, "All", "Scarves", "Deals"].some((c) => "shop:" + c === hash)
)
  route = hash;
history.replaceState({ route, query }, "");
render();
