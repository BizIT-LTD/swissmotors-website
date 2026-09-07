# Content and asset audit

Checked directly on 7 September 2026. All six HTML pages in the live site's navigation and XML page sitemap were retrieved. The crawl also checked robots.txt, sitemap_index.xml and wp-sitemap.xml. Original text snapshots and discovered links are in `source/` and `live-site-audit.json`. The initial folder contained only 17 supplied image files; no existing application, framework, Git repository, incoming folder or project instructions were present.

## Verified business details

| Detail | Value | Source |
|---|---|---|
| Name | Swiss Motors | https://swissmotors.com.au/ |
| Address | 10 Tengah Crescent, Mona Vale NSW 2103, Australia | https://swissmotors.com.au/contact/ |
| Phone | (02) 9997 3280 | https://swissmotors.com.au/contact/ |
| Email | info@swissmotors.com.au | https://swissmotors.com.au/contact/ |
| Hours | Monday–Friday, 8:00 AM–5:00 PM | https://swissmotors.com.au/contact/ |
| Weekends | Saturday and Sunday closed | https://swissmotors.com.au/contact/ |
| Family-owned workshop | Stated in the About page | https://swissmotors.com.au/about/ |

Booking controls on the live site opened a form or linked to internal pages. No independent online booking service was found. All new booking CTAs use the verified telephone number or email. Google Maps directions use the verified street address. No form, map embed, third-party review widget, analytics or non-essential cookies have been introduced.

## Service evidence and rewriting decisions

| New page | Existing evidence and scope |
|---|---|
| Car Service Mona Vale | `/car-service-mona-vale/`: oil/filter servicing, tyre pressure checks, vehicle assessment, radiator/cooling repairs. |
| Logbook Servicing | `/`, `/contact/`, `/car-service-mona-vale/`: manufacturer specifications, logbook stamping, in/out of warranty servicing, original parts for new vehicles under warranty. No unconditional warranty preservation claim. |
| European Car Service | `/about/`: imported/domestic vehicles; `/car-service-mona-vale/`: European vehicle servicing context; homepage customer reviews describe European cars. Avoided converting a customer's specialist opinion into a factory accreditation or brand certification. No invented marques or equipment. |
| Brake Repairs | `/` and `/car-service-mona-vale/`: pads, rotors, brake fluid service and parking brake cables. Removed unrelated wallpaper copy and ambiguous service fragments. |
| Battery and Electrical | `/services/`: battery diagnosis/replacement, alternator and starter services. Removed unconfirmed current free-testing promotion and homepage 24-month guarantee. |
| Air Conditioning Service | `/services/`: visual, temperature, pressure, refrigerant and performance checks. No licence number, certification or fixed-price regas invented. |
| Wheel Alignment and Suspension | `/services/`: alignment, steering/suspension diagnosis, computer measurements; `/`: balancing. Did not invent suspension replacement packages. |
| Timing Belt Service | `/timing-belt-mona-vale/`: replacement, alignment/tension and possible related components. Removed duplicated brake paragraphs and generic mileage intervals. |
| Rego and Pink Slip Inspections | `/` and `/car-service-mona-vale/`: Pink Slip inspections while waiting. Removed the blanket claim that all vehicles over five years need inspections, the apparent CTP-selling claim and guaranteed duration. |

NSW registration wording was checked against [Service NSW's safety inspection guidance](https://www.service.nsw.gov.au/transaction/get-a-safety-inspection-report-pink-slip). The service page links to that guidance. Most light vehicles over five years need a report; the renewal notice determines the requirement. Pink Slip and CTP Green Slip are distinguished. No price or guaranteed pass is stated.

The old About page conflicts between 20 and 25 years. Neither figure is reused. Other removed claims include 100% satisfaction, same-day work, absolute repair guarantees, “expert engineers”, superlatives and inaccurate/template content. No founding year, ABN, licence, certifications, prices, courtesy car availability or customer statistics have been invented.

Nearby suburbs are used as geographical context, not as claims of additional premises. The site has a single physical business address and no duplicated suburb landing pages.

## Customer testimonials

The live Home and Services pages display testimonials from Mikko Rastifar and Susan Woodward. The new homepage uses short exact excerpts (21 words in total) with names and labels identifying them as excerpts from the previous site. The supplied review link is preserved from the live homepage. It is a Google business search/review link, not an independently verified current review feed.

The homepage also contained Google-widget reviews attributed to Tony Sayyadi, Emil Sarkissian, zia, Ramtin Shams, shahin moeini, Amir Shay, H B and Negin, plus a displayed 5.0/17 aggregate. Those ratings/counts are not presented as current and have not been copied into the new site. Review dates were unavailable. Full captured source text is retained for owner review; no review was fabricated.

No Review or AggregateRating schema is included. Google's [review snippet rules](https://developers.google.com/search/docs/appearance/structured-data/review-snippet) exclude self-serving LocalBusiness review snippets. AutoRepair is a subtype of LocalBusiness, so the AutoRepair entity supplies the business markup without an unnecessary duplicate entity. Service and BreadcrumbList entities describe their relevant pages. FAQPage markup matches the displayed questions and answers; no Google FAQ rich result or ranking promise is made.

## Assets

`asset-inventory.json` records all 17 original files, dimensions and sizes. `asset-contact-sheet.jpg` was used to inspect all supplied images. No `_incoming` directory existed. Original files remain untouched at their supplied paths. There are 39 SEO-named WebP photo derivatives (640, 960 and up to 1440 pixels) in `assets/images/`; logo-derived icons are in `assets/icons/`, with `favicon.ico` at the root. `asset-manifest.json` maps each derivative to its original. Thirteen `.htaccess` rules redirect former WordPress URLs for these supplied photographs, including resized variants, to their new image paths; `legacy-image-redirects.json` records the mapping.

The three `rsw_1440h_1440` workshop photographs are used prominently. Existing supplied component photos illustrate individual services; no new stock imagery was downloaded or generated. The full original logo was retained, including its white background. Its source resolution is only 240×240; a future vector or larger source would improve large app icons. Unused supplied checklist graphics and the duplicate logo are preserved.

## Privacy and items to confirm before publication

The Privacy Policy describes the actual static website and its direct contact links. It avoids inventing internal retention periods, data processors or promises about data sales. The [OAIC personal information guidance](https://www.oaic.gov.au/privacy/your-privacy-rights/your-personal-information/what-is-personal-information) was consulted for context. The owner should confirm hosting/email providers, retention practices and any overseas handling before publication if a broader business privacy policy is required. Those internal details were not on the old site.

No essential build asset is missing. Optional improvements: a high-resolution/vector logo, more current workshop/exterior/team photos, confirmed public holiday hours, and updated testimonial source/date information. Confirm ongoing service availability during the owner's requested review. Nothing has been pushed or deployed.
