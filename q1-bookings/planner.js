// Founden Q1 2027 booking planner. Includes the public booking preview calendar and booking link format.
(() => {
  function money(cents, currency) {
    return new Intl.NumberFormat("en-US", { style: "currency", currency: currency.toUpperCase(), minimumFractionDigits: cents % 100 === 0 ? 0 : 2 }).format(cents / 100);
  }
  function duration(minutes) {
    let h = Math.floor(minutes / 60), m = minutes % 60;
    return [h ? `${h} hr` : "", m ? `${m} min` : ""].filter(Boolean).join(" ");
  }
  var timeWords = (iso, tz) => new Intl.DateTimeFormat("en-US", { timeZone: tz, hour: "numeric", minute: "2-digit" }).format(new Date(iso));
  var localDay = (iso, tz) => new Intl.DateTimeFormat("en-CA", { timeZone: tz }).format(new Date(iso));
  function addDays(day, n) {
    let d = /* @__PURE__ */ new Date(`${day}T12:00:00Z`);
    return d.setUTCDate(d.getUTCDate() + n), d.toISOString().slice(0, 10);
  }
  function zonedMoment(day, time2, tz) {
    let asUtc = Date.parse(`${day}T${time2.length === 5 ? time2 : time2.slice(0, 5)}:00Z`), offsetAt = (t) => {
      let parts = new Intl.DateTimeFormat("en-US", { timeZone: tz, hourCycle: "h23", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", second: "2-digit" }).formatToParts(new Date(t)), n = (type) => Number(parts.find((x) => x.type === type)?.value);
      return Date.UTC(n("year"), n("month") - 1, n("day"), n("hour"), n("minute"), n("second")) - t;
    }, first = asUtc - offsetAt(asUtc);
    return new Date(asUtc - offsetAt(first));
  }
  var TRADES = [{ id: "hair-salon", label: "Hair salon", kind: "hair salon", services: [["Haircut", 45], ["Color", 120], ["Blowout", 45]] }, { id: "home-salon", label: "Home salon", kind: "home salon", atHome: true, services: [["Haircut", 45], ["Color", 120], ["Blowout", 45]] }, { id: "barber", label: "Barber shop", kind: "barber shop", services: [["Haircut", 30], ["Haircut and beard", 45], ["Kids haircut", 30]] }, { id: "braids", label: "Braids and locs", kind: "braiding business", services: [["Knotless braids", 300], ["Cornrows", 120], ["Loc retwist", 90]] }, { id: "lashes-brows", label: "Lashes and brows", kind: "lash and brow studio", services: [["Classic lash set", 120], ["Lash fill", 60], ["Brow shaping", 30]] }, { id: "nails", label: "Nails", kind: "nail studio", services: [["Manicure", 45], ["Pedicure", 60], ["Gel set", 90]] }, { id: "facials", label: "Facials and skin", kind: "skin care studio", services: [["Signature facial", 60], ["Express facial", 30], ["Waxing", 30]] }, { id: "makeup", label: "Makeup", kind: "makeup business", atClient: true, services: [["Event makeup", 60], ["Bridal makeup", 90], ["Bridal trial", 90]] }, { id: "permanent-makeup", label: "Permanent makeup", kind: "permanent makeup studio", services: [["Consultation", 30], ["Microblading", 150], ["Touch-up", 90]] }, { id: "massage", label: "Massage", kind: "massage practice", services: [["60 minute massage", 60], ["90 minute massage", 90]] }, { id: "tattoo", label: "Tattoo studio", kind: "tattoo studio", services: [["Consultation", 30], ["Small tattoo", 120], ["Half day session", 240]] }, { id: "dog-grooming", label: "Dog grooming", kind: "dog grooming business", services: [["Full groom", 90], ["Bath and brush", 45], ["Nail trim", 30]] }, { id: "cleaning", label: "Home cleaning", kind: "home cleaning business", atClient: true, services: [["Regular clean", 120], ["Deep clean", 240], ["Move out clean", 300]] }, { id: "handyman", label: "Handyman", kind: "handyman business", atClient: true, services: [["Small job", 60], ["Half day", 240], ["Quote visit", 30]] }, { id: "detailing", label: "Car detailing", kind: "car detailing business", atClient: true, services: [["Interior detail", 120], ["Full detail", 240], ["Exterior wash", 60]] }, { id: "photography", label: "Photography", kind: "photography business", services: [["Portrait session", 60], ["Family session", 90], ["Planning call", 30]] }, { id: "training", label: "Personal training", kind: "personal training business", services: [["First session", 60], ["Training session", 60], ["Check-in", 30]] }, { id: "lessons", label: "Lessons and tutoring", kind: "lessons and tutoring business", services: [["Trial lesson", 30], ["One hour lesson", 60]] }, { id: "consulting", label: "Independent consultant", kind: "consulting practice", online: true, days: [1, 2, 3, 4, 5], services: [["Discovery call", 30], ["Strategy session", 60], ["Advisory workshop", 90]] }, { id: "coaching", label: "Executive and business coach", kind: "coaching practice", online: true, days: [1, 2, 3, 4, 5], services: [["Intro chemistry call", 30], ["1-on-1 coaching session", 60], ["Quarterly strategy intensive", 90]] }, { id: "accounting", label: "Accountant and tax advisor", kind: "accounting and tax practice", online: true, days: [1, 2, 3, 4, 5], services: [["Tax consultation", 30], ["Advisory and tax review", 60], ["Quarterly books review", 60]] }, { id: "therapy", label: "Therapist and counselor", kind: "therapy and counseling practice", online: true, days: [1, 2, 3, 4, 5], services: [["Initial consultation", 20], ["Individual session", 50], ["Intake assessment", 60]] }, { id: "boutique-firm", label: "Boutique service firm", kind: "boutique service firm", online: true, days: [1, 2, 3, 4, 5], services: [["Scoping call", 30], ["Paid audit and review", 60], ["Kickoff workshop", 90]] }, { id: "legal-advisory", label: "Independent attorney and advisor", kind: "legal advisory practice", online: true, days: [1, 2, 3, 4, 5], services: [["Initial consultation", 30], ["Contract review", 60], ["Strategy session", 60]] }, { id: "other", label: "Something else", kind: "business", services: [["First visit", 60]] }];
  var FIRST_TRADE = TRADES[0], tradeOf = (id) => TRADES.find((t) => t.id === id) ?? FIRST_TRADE, DAYS_AHEAD = 60, NOTICE_MINUTES = 120, SLOT_MINUTES = 30;
  function exampleTrial(tradeId) {
    let trade = tradeOf(tradeId);
    return { trade: trade.id, business: "", services: trade.services.map(([name, minutes], i) => ({ id: `${trade.id}-${i + 1}`, name, minutes, price: "" })), days: trade.days ? [...trade.days] : [2, 3, 4, 5, 6], opens: "09:00", closes: "17:00", opensOn: "", atClient: trade.atClient ?? false, atHome: trade.atHome ?? false, ...trade.online ? { online: true } : {}, edited: false };
  }
  function priceCents(typed) {
    let plain = typed.replace(/[$,\s]/g, "");
    if (!/^\d{1,6}(\.\d{1,2})?$/.test(plain)) return null;
    let cents = Math.round(Number(plain) * 100);
    return cents > 0 ? cents : null;
  }
  var named = (trial) => trial.services.filter((s) => s.name.trim()), HOME_WORDS = "We work from home: you get the address once your visit is confirmed", ONLINE_WORDS = "Online session: you get the video call link once your booking is confirmed";
  function serviceDepositCents(price, mode) {
    return !price || !mode || mode === "none" ? null : mode === "full" ? price : Math.max(100, Math.round(price / 2));
  }
  function trialPage(trial, timezone, now = /* @__PURE__ */ new Date()) {
    let today = localDay(now.toISOString(), timezone);
    return { timezone, confirm_mode: trial.confirmMode === "instant" ? "instant" : "owner", paused: false, opens_on: trial.opensOn > today ? trial.opensOn : null, max_days_ahead: DAYS_AHEAD, cancel_notice_hours: 24, area: trial.atHome ? HOME_WORDS : trial.online ? ONLINE_WORDS : null, policy: null, today, hours: trial.days.map((weekday) => ({ weekday, opens: trial.opens, closes: trial.closes })), services: named(trial).map((s) => {
      let cents = priceCents(s.price);
      return { id: s.id, slug: s.id, name: s.name.trim(), description: null, category: null, minutes: s.minutes, price_cents: cents, price_from: false, currency: "usd", deposit_cents: serviceDepositCents(cents, trial.paymentMode), at_client: trial.atClient, kind: "appointment", first_day: null, last_day: null };
    }), staff: [] };
  }
  var minutesOf = (clock) => Number(clock.slice(0, 2)) * 60 + Number(clock.slice(3, 5)), clockOf = (minutes) => `${String(Math.floor(minutes / 60)).padStart(2, "0")}:${String(minutes % 60).padStart(2, "0")}`, overlaps = (starts2, ends2, taken) => taken.some((t) => t.starts < ends2 && t.ends > starts2);
  function trialTimes(page, serviceId, from, days, taken, now = /* @__PURE__ */ new Date()) {
    let service2 = page.services.find((s) => s.id === serviceId);
    if (!service2) return [];
    let first = page.opens_on ?? page.today, last = addDays(first, page.max_days_ahead), soonest = now.getTime() + NOTICE_MINUTES * 6e4, free = [];
    for (let n = 0; n < days; n += 1) {
      let day = addDays(from, n);
      if (day < first || day > last) continue;
      let weekday = (/* @__PURE__ */ new Date(`${day}T12:00:00Z`)).getUTCDay();
      for (let h of page.hours.filter((x) => x.weekday === weekday)) for (let at = minutesOf(h.opens); at + service2.minutes <= minutesOf(h.closes); at += SLOT_MINUTES) {
        let starts2 = zonedMoment(day, clockOf(at), page.timezone).getTime(), ends2 = starts2 + service2.minutes * 6e4;
        starts2 < soonest || overlaps(starts2, ends2, taken) || free.push({ starts_at: new Date(starts2).toISOString(), ends_at: new Date(ends2).toISOString(), staff_ids: [], session_id: null, seats_left: null });
      }
    }
    return free;
  }
  var DAY_NAMES = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"], WEEK_FROM_MONDAY = [1, 2, 3, 4, 5, 6, 0], WEEKDAYS = WEEK_FROM_MONDAY.map((day) => ({ day, name: DAY_NAMES[day], short: DAY_NAMES[day].slice(0, 3) }));
  var FRAGMENT = "#booking=", trialFragment = (trial) => FRAGMENT + encodeURIComponent(JSON.stringify(trial));
  var byId = (id) => document.getElementById(id), usd = (cents) => money(cents, "usd"), names = ["January", "February", "March"], integer = (n) => n.toLocaleString("en-US"), bookings = (n) => integer(n) + (n === 1 ? " booking" : " bookings"), form = byId("inputs"), service = byId("service"), length = byId("minutes"), starts = byId("start"), ends = byId("end"), preview = byId("preview"), adjust = byId("adjust"), results = byId("results"), example = "lashes-brows-2", extend = byId("extend"), jump = byId("jump"), channel = new URLSearchParams(location.search).get("via"), source = ["bluesky", "payhip", "eloquens"].includes(channel) ? channel : "github", services = /* @__PURE__ */ new Map();
  for (let trade of TRADES) {
    let group = document.createElement("optgroup");
    group.label = trade.label;
    let draft = exampleTrial(trade.id);
    for (let s of draft.services) group.append(new Option(s.name + " (" + trade.label + ")", s.id, s.id === example, s.id === example)), services.set(s.id, { draft, s });
    service.append(group);
  }
  var defaultLength = services.get(example).s.minutes;
  for (let m of [15, 20, 30, 45, 50, 60, 75, 90, 120, 150, 180, 240, 300, 360]) length.add(new Option(duration(m), m, m === defaultLength, m === defaultLength));
  var dayInputs = WEEKDAYS.map(({ day, name, short }) => {
    let label = document.createElement("label"), box = document.createElement("input"), text = document.createElement("span");
    return box.type = "checkbox", box.value = day, box.setAttribute("aria-label", name), box.defaultChecked = day === 2 || day === 4, text.textContent = short, label.append(box, text), byId("days").append(label), box;
  }), clocks = Array.from({ length: 35 }, (_, i) => new Date(Date.UTC(2027, 0, 1, 6, i * 30)).toISOString().slice(11, 16)), time = (t) => timeWords("2027-01-01T" + t + ":00Z", "UTC");
  for (let t of clocks) starts.add(new Option(time(t), t, t === "09:00", t === "09:00")), ends.add(new Option(time(t), t, t === "11:30", t === "11:30"));
  function times(trial) {
    let date = "2027-01-04", now = /* @__PURE__ */ new Date("2027-01-01T00:00:00Z"), page = trialPage({ ...trial, opensOn: date, days: [1] }, "UTC", now), available = trialTimes(page, trial.services[0].id, date, 1, [], now), slots = [];
    for (let slot of available) (!slots.length || slot.starts_at >= slots[slots.length - 1].ends_at) && slots.push(slot);
    return slots.map((s) => [s.starts_at.slice(11, 16), s.ends_at.slice(11, 16)]);
  }
  function message(title, text) {
    byId("answer").textContent = title, byId("explain").textContent = text;
  }
  var copy = byId("copy"), manual = byId("manual"), feedback = byId("feedback");
  copy.onclick = async () => {
    if (!preview.hasAttribute("href")) return;
    let from = preview.href, link = new URL(from);
    link.searchParams.set("utm_medium", "planner_share");
    try {
      await navigator.clipboard.writeText(link.href), preview.href === from && (feedback.textContent = "Preview link copied.");
    } catch {
      if (preview.href !== from) return;
      feedback.textContent = "Select and copy the preview link below.", manual.value = link.href, manual.hidden = false, manual.select();
    }
  };
  var csv;
  function render() {
    results.hidden = true, jump.hidden = true, jump.removeAttribute("href"), feedback.textContent = "", manual.hidden = true, manual.value = "", extend.hidden = true, preview.removeAttribute("href"), adjust.hidden = true, csv = "";
    let cents = priceCents(byId("fee").value), goal = Math.round(byId("target").valueAsNumber * 100);
    if (!cents || !byId("fee").validity.valid) return message("Enter your price", "Use a dollar amount from $0.01 to $999,999.99.");
    if (!byId("target").validity.valid || goal < 1 || !Number.isSafeInteger(goal + cents)) return message("Enter your monthly goal", "Use a positive dollar amount with up to two decimal places.");
    if (!byId("opensOn").validity.valid) return message("Check your opening date", "Pick a date from January 1 to March 31, 2027.");
    let days = dayInputs.filter((b) => b.checked).map((b) => Number(b.value));
    if (!days.length) return message("Choose a working day", "Select the days you plan to take appointments.");
    if (ends.value <= starts.value) return message("Check your hours", "Closing time needs to be later than opening time.");
    let { s, draft } = services.get(service.value), trial = { ...draft, services: [{ ...s, minutes: Number(length.value), price: (cents / 100).toFixed(2) }], days, opens: starts.value, closes: ends.value, opensOn: byId("opensOn").value, edited: true }, slots = times(trial);
    if (!slots.length) return message("This appointment needs more time", "Extend your hours or choose a shorter service.");
    let dates = names.map(() => []);
    for (let d = trial.opensOn; d < "2027-04-01"; d = addDays(d, 1)) {
      let date = /* @__PURE__ */ new Date(d + "T12:00:00Z");
      days.includes(date.getUTCDay()) && dates[date.getUTCMonth()].push(d);
    }
    let totalDays = dates.flat().length;
    if (!totalDays) return message("No working dates left", "Select a working day that falls on or after your opening date in Q1.");
    let need = Math.ceil(goal / cents), counts = dates.map((ds) => ds.length * slots.length), sum = totalDays * slots.length, short = counts.findIndex((n, i) => dates[i].length > 0 && n < need);
    message(bookings(need) + " a month", integer(need) + " \xD7 " + usd(cents) + " = " + usd(need * cents) + " in gross sales. " + (short < 0 ? "There is room in every month you work." : names[short] + " has room for " + bookings(counts[short]) + ".")), byId("outcome").textContent = integer(sum) + " available times in Q1", byId("months").replaceChildren(...counts.map((count, i) => {
      let row = document.createElement("div");
      return row.className = "month", row.innerHTML = '<div class="row"><strong></strong><span></span></div><div class="track" aria-hidden="true"><span class="fill"></span></div><p></p>', row.querySelector("strong").textContent = names[i], row.querySelector(".row span").textContent = usd(count * cents) + " at capacity", row.querySelector(".fill").style.width = Math.min(count / need, 1) * 100 + "%", row.querySelector("p").textContent = count ? integer(dates[i].length) + (dates[i].length === 1 ? " day \xD7 " : " days \xD7 ") + slots.length + " = " + bookings(count) + ". " + (count < need ? bookings(need - count) + " short." : count === need ? "Every spot needs to fill." : bookings(count - need) + " to spare.") : "No working days.", row;
    }));
    let floor = Math.min(...counts.filter(Boolean)), suggested = Math.ceil(goal / floor);
    byId("advice").textContent = short < 0 ? "You need to fill " + bookings(need) + " out of " + integer(floor) + " in your shortest working month." : "At your current hours, the lowest fee that reaches " + usd(goal) + " in each working month is " + usd(suggested) + " per booking, assuming every slot fills.", short >= 0 && priceCents((suggested / 100).toFixed(2)) === suggested && (adjust.hidden = false, adjust.textContent = "Try " + usd(suggested) + " per booking", adjust.onclick = () => {
      byId("fee").value = (suggested / 100).toFixed(2), render(), preview.focus();
    }), csv = ["Local date,Start,End,Service,Price USD", ...dates.flat().flatMap((d) => slots.map(([start, end]) => [d, start, end, '"' + s.name.replaceAll('"', '""') + '"', (cents / 100).toFixed(2)].join(",")))].join(`\r
`) + `\r
`;
    let url = new URL("https://founden.ai/solutions/ai-booking-business-builder");
    if (url.search = new URLSearchParams({ utm_source: source, utm_medium: "planner", utm_campaign: "q1_bookings_2027", utm_content: trial.trade }).toString(), preview.href = url.toString() + trialFragment(trial), short >= 0) {
      let limit = Math.min(...dates.map((ds) => ds.length).filter(Boolean)), perDay = Math.ceil(need / limit), latest = times({ ...trial, closes: clocks.at(-1) })[perDay - 1]?.[1], close = latest && clocks.find((t) => t >= latest);
      close && (extend.textContent = "Try closing at " + time(close) + " for " + bookings(limit * perDay) + " in your shortest month", extend.onclick = () => {
        ends.value = close, render(), preview.focus();
      }, extend.hidden = false);
    }
    results.hidden = false, jump.href = preview.href, jump.hidden = false;
  }
  service.addEventListener("input", () => {
    length.value = String(services.get(service.value).s.minutes);
  });
  form.addEventListener("input", render);
  form.addEventListener("submit", (e) => {
    e.preventDefault(), render(), results.hidden || results.scrollIntoView();
  });
  form.addEventListener("reset", () => requestAnimationFrame(render));
  byId("print").onclick = () => window.print();
  byId("export").onclick = () => {
    let link = document.createElement("a");
    link.href = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" })), link.download = "Q1-2027-available-times.csv", link.click(), setTimeout(() => URL.revokeObjectURL(link.href), 1e3);
  };
  render();
})();
