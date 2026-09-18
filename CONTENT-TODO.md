# Content to confirm before launch

The site was built to make **no unverified claims**. There are no statements
about certifications, years in business, export volumes, number of countries
served, client names, production facilities or awards — because none of that
was supplied.

Everything below is either a placeholder or a proposal that the business
should confirm, correct or delete.

---

## 1. Blocking — the site should not go live with these as-is

| Item | Where | Current value |
| ---- | ----- | ------------- |
| **Domain** | `src/data/company.ts` → `SITE_URL`, plus `public/robots.txt` and `public/sitemap.xml` | `https://www.valuegreensimpex.com` — a guess. Canonical URLs, the sitemap and Open Graph tags all depend on it. |
| **Email address** | `src/data/company.ts` → `COMPANY.email` | `info@valuegreensimpex.com` — invented. It is shown on the contact page, in the footer and in the form's success message. |
| **Registered address** | `src/data/company.ts` → `COMPANY.address` | `Tamil Nadu, India` — inferred, not confirmed. Shown in the footer, on the contact page, and in the Organization structured data. |
| **Business hours** | `src/data/company.ts` → `COMPANY.hours` | `Monday – Saturday, 9:30 AM – 7:00 PM IST` — a plausible default, not confirmed. |

---

## 2. Confirmed and already in place

These came from the brief and are live on the site:

- Business name: **Value Greens Impex**
- Business type: Indian Export & Import Company
- Product lines: **Spices** and **Garments** only
- Partner 1: **M. Sirajudeen** — +91 98430 96445
- Partner 2: **S. Mohamed Fazil** — +91 94438 59591
- WhatsApp number: **+91 98430 96445**, default message `Value Greens Impex`
- Tagline (from the logo): *Clothing & Spices · From India · To Every Corner*

If either partner's role should be more specific than "Partner", update
`PARTNERS[].role` in `src/data/company.ts`.

---

## 3. Product catalogue — proposed, needs confirming

Every product in `src/data/products.ts` is a **proposal** based on what Indian
exporters in these categories commonly supply. Confirm which ones Value Greens
Impex actually supplies and delete the rest. The pages read correctly with any
number of items.

**Spices (12 proposed):** Cumin Seeds · Coriander Seeds · Fennel Seeds ·
Fenugreek Seeds · Mustard Seeds · Turmeric · Red Chilli · Black Pepper ·
Cardamom · Cinnamon & Cassia · Cloves · Spice Powders & Blends

**Garments (8 proposed):** Cotton Garments · T-Shirts · Shirts · Trousers &
Bottoms · Kurtis & Ethnic Wear · Sarees & Drapes · Home Textiles · Kidswear

The product pages already say in visible copy that the list is a proposed
catalogue and that availability is confirmed per enquiry — but it is still
better to show only what you actually source.

---

## 4. Export process — confirm this is how you work

`src/data/site.ts` → `PROCESS_STEPS`. The five steps came from the brief:

1. Share Your Requirement
2. Product Sourcing
3. Requirement Confirmation
4. Order Coordination
5. Export & Shipment Support

The section is introduced as *"This is the workflow we follow"*. Confirm each
step matches reality, particularly step 5 — **the site states that you prepare
and coordinate export documentation**. If that is not a service you provide,
edit or remove:

- `PROCESS_STEPS[4]` in `src/data/site.ts`
- the `documentation` entry in `BENEFITS` in the same file

---

## 5. Capability statements — confirm or soften

`src/data/site.ts` → `BENEFITS`. These describe how you work rather than
claiming credentials, but each should still be true:

- Responsive communication — *"aim to reply the same working day"*
- Specification-led sourcing
- Two focused product lines
- Buyer-side coordination
- **Export documentation support** — see above
- Built for repeat business

Also in `src/data/site.ts` → `VALUES`, used on the About page.

The sourcing approach blocks on each product page mention that **samples can
be arranged on request**. Confirm you can do this.

---

## 6. Product photography — licensed library images

Every product now carries a real photograph from Pexels, used under the
[Pexels License](https://www.pexels.com/license/): free for commercial use,
no attribution required. See [IMAGE-CREDITS.md](IMAGE-CREDITS.md) for the full
list and the regeneration commands.

**What to be aware of:** these illustrate the categories — they are not
photographs of stock Value Greens Impex holds or has shipped. That is normal
for a sourcing business and the site never claims otherwise, but it is worth a
deliberate decision on your part:

- Happy with illustrative imagery? Nothing to do.
- Want photographs of goods you have actually sourced? Replace them — one line
  per product, see the **Product images** section of [README.md](README.md).

Two things to check before launch:

1. **The kurti photograph shows an identifiable person.** The Pexels License
   permits this, but if you would rather not have a model on the site, swap
   `kurtis` for a flat-lay of the garment instead.
2. **Confirm each photo actually matches what you supply.** For example the
   trousers image shows denim; if you source chinos rather than jeans, pick a
   photo that reflects that.

---

## 7. The About page carries a visible note

The About page currently contains a short panel explaining that the site makes
no claim about certifications, years in business, export volumes, destination
countries or client names, and that those can be added once verified.

**Remove that panel** (`src/pages/About/About.tsx`, the `<aside>` headed
"A note on this page") once the real details are in.

---

## 8. The contact form has no backend

`src/pages/Contact/InquiryForm.tsx`. Submitting validates the entry and then
opens WhatsApp with the enquiry composed, ready to send. The contact page says
so plainly and the site never claims messages are stored or emailed.

If you want enquiries by email or into a CRM, connect an endpoint in
`submitToBackend` — see [README.md](README.md). Until then, the current
behaviour is honest and works.

---

## 9. Optional additions

Not built, because no information was supplied:

- Social media links (footer `sameAs` in the structured data is currently just
  the WhatsApp link)
- Your own product photography, replacing the licensed library images
- GST / IEC / registration numbers, if you want them in the footer
- Certifications (FSSAI, APEDA, Spices Board registration, ISO, GOTS…) — add
  only what you actually hold
- Google Analytics or similar
- A map on the contact page, once the address is confirmed
