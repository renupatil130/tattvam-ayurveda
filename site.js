// CLINIC DETAILS: fill these in once and every page picks them up.
// Anything left as "" stays hidden on the website.
const CLINIC = {
  whatsapp: "",   // country code first, digits only, for example 91XXXXXXXXXX
  phone: "",      // for example +91 XXXXX XXXXX
  email: "",
  address: "",    // full street address
  hours: ""       // for example 10:00 am to 3:00 pm, 6:00 pm to 9:00 pm
};

const $ = id => document.getElementById(id);

// Contact details on the booking page
const links = { phone: v => "tel:" + v.replace(/[^+\d]/g, ""), email: v => "mailto:" + v, whatsapp: v => "https://wa.me/" + v };
document.querySelectorAll("[data-clinic]").forEach(row => {
  const key = row.dataset.clinic, value = CLINIC[key];
  if (!value) return;
  const dd = row.querySelector("dd");
  if (links[key]) {
    const a = document.createElement("a");
    a.href = links[key](value);
    a.textContent = key === "whatsapp" ? "+" + value : value;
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
    if (CLINIC.whatsapp) {
      const a = document.createElement("a");
      a.href = "https://wa.me/" + CLINIC.whatsapp + "?text=" + encodeURIComponent(msg);
      a.textContent = "Open WhatsApp to send this request";
      out.replaceChildren(a);
    } else out.textContent = "Nothing has been sent yet: the clinic’s WhatsApp number still has to be added. Your message will read:\n\n" + msg;
  });
}
