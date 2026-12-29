// CLINIC DETAILS: fill these in once and every page picks them up.
// Anything left as "" stays hidden on the website.
const CLINIC = {
  whatsapp: ["917411241630", "919743972299"],   // country code first, digits only; the first one is the main number
  phone: "",      // for example +91 XXXXX XXXXX
  email: "",
  hours: ""       // for example 10:00 am to 3:00 pm, 6:00 pm to 9:00 pm
};

const $ = id => document.getElementById(id);

const showNumber = n => n.replace(/^91(\d{5})(\d{5})$/, "+91 $1 $2");

// Phone, email and hours on the booking page
const links = { phone: v => "tel:" + v.replace(/[^+\d]/g, ""), email: v => "mailto:" + v };
document.querySelectorAll("[data-clinic]").forEach(row => {
  const key = row.dataset.clinic, value = CLINIC[key];
  if (!value) return;
  const dd = row.querySelector("dd");
  if (links[key]) {
    const a = document.createElement("a");
    a.href = links[key](value);
    a.textContent = value;
    dd.replaceChildren(a);
  } else dd.textContent = value;
  row.hidden = false;
});

// Phone menu: close after choosing a link or pressing Escape
const menu = document.querySelector(".menu");
if (menu) {
  menu.addEventListener("click", e => { if (e.target.closest("a")) menu.open = false; });
  document.addEventListener("keydown", e => { if (e.key === "Escape") menu.open = false; });
}

// Booking form: prepares a WhatsApp message for the visitor to send
const form = $("form");
if (form) {
  const choose = () => {
    const wanted = new URLSearchParams(location.hash.slice(1)).get("for");
    if (wanted && [...$("tr").options].some(o => o.value === wanted)) $("tr").value = wanted;
  };
  choose();
  addEventListener("hashchange", choose);
  form.addEventListener("submit", e => {
    e.preventDefault();
    const day = $("dt").value ? $("dt").value.split("-").reverse().join("-") : "any day";
    const lines = [
      ["Name", $("nm").value], ["Phone", $("ph").value], ["Email", $("em").value], ["Town or city", $("tw").value],
      ["Consultation", $("ty").value], ["Looking for", $("tr").value], ["Preferred day", day + ", " + $("tm").value],
      ["Concern", $("co").value], ["Heard about you from", $("hw").value]
    ].filter(l => l[1].trim()).map(l => l.join(": "));
    const msg = "Namaste Tattvam, I would like an appointment.\n" + lines.join("\n");
    const out = $("out");
    out.replaceChildren("Your message is ready. Open WhatsApp and press send:");
    CLINIC.whatsapp.forEach((number, i) => {
      const a = document.createElement("a");
      a.className = i ? "more" : "btn";
      a.target = "_blank";
      a.rel = "noopener";
      a.href = "https://wa.me/" + number + "?text=" + encodeURIComponent(msg);
      a.textContent = (i ? "Or send to " : "Send to ") + showNumber(number);
      out.append(a);
    });
  });
}
