# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

People in Greece considering a new home, a building, a renovation, or a property transformation. They arrive to understand who would carry the work out, what the work includes, and how to start a conversation. A second audience is the company itself, which needs a site that can later receive real project records without presenting placeholders as finished work.

## Product Purpose

A public website for The Compass Estates. It explains the practice, the four service areas, the way a project proceeds, and how to send an inquiry. Success is a visitor who understands the offer and can submit a clear request, without being shown invented credentials, metrics, or completed projects.

## Positioning

A construction and property development practice that takes a project from the first conversation through study, coordination, and delivery. The site’s mechanism is editorial presentation of spaces and a direct inquiry, not a listing portal and not a trade-by-trade contractor catalog.

## Operating Context

Greek-language marketing site. Inquiries are submitted through a validated form, stored by the existing server route, and optionally emailed when Resend is configured. There is no public account, listing search, or client portal.

## Capabilities and Constraints

- Pages: home, company, services overview, four service pages, projects overview, project detail, process, contact, privacy.
- The contact form collects name, phone, email, project area, service, description, optional budget, and optional files. It requires privacy consent.
- Phone, email, and street address render only when `NEXT_PUBLIC_COMPANY_PHONE`, `NEXT_PUBLIC_COMPANY_EMAIL`, and `NEXT_PUBLIC_COMPANY_ADDRESS` are set. Otherwise the interface shows configuration placeholders and does not invent them.
- Public URL comes from `NEXT_PUBLIC_SITE_URL`, falling back to the existing project host until a domain is confirmed.
- Project entries shipped now are marked placeholders. No locations, client names, costs, or completion claims.
- Hours, map pin, and social accounts are omitted until they are real.
- Do not publish the previous company’s name, logo, red identity, or trade-catalog structure.
- The original Gjoka project lives in a separate repository and is not modified from this one.
- Stack is the existing Next.js app. Contact storage, rate limiting, and email stay in place.

## Brand Commitments

- Name: The Compass Estates.
- Primary Greek line: “Χώροι που γίνονται τόποι.”
- English line: “Spaces designed to become places.”
- Supporting Greek lines: “Δημιουργούμε χώρους με προοπτική.” and “Από την ιδέα, στην κατοικία που ονειρεύεστε.”
- Hero headline retained: “Η αρχιτεκτονική της επόμενης ημέρας.”
- Voice: natural, confident Greek. No superlatives and no unverified performance claims.
- Palette, pinned: charcoal `#171A1D`, warm ivory `#E9E4DA`, soft white `#F7F6F2`, architectural bronze `#A58B68`, muted sage `#777D70`, warm grey `#B8B5AE`. No red, no bright orange, no heavy gradients, no glass as decoration.
- Type, pinned for Greek coverage: Cormorant Garamond for headlines, Manrope for interface and body.
- Mark: a new typographic logo with a geometric compass. The previous building monogram is not reused.
- Homepage section order, navigation labels, and the supplied headlines are binding.

## Evidence on Hand

- Engineering: Next.js App Router, the inquiry API, validation, sitemap, and robots from this repository.
- No verified phone, email, address, completed project, client, or location for the new brand.
- Photography is stock architectural reference, labeled as indicative, until the company supplies its own.

## Product Principles

- Say only what the practice can stand behind.
- Show the space before explaining the service.
- Make the next conversation obvious.
- Keep placeholders visibly provisional.
- Treat precision as a tone, not a statistic.

## Accessibility & Inclusion

Greek interface. Text contrast at least WCAG AA. Motion respects `prefers-reduced-motion`. Forms expose errors and success in text, not color alone.
