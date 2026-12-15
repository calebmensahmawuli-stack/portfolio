# Launch checklist

Tick each item before you share the site. Run `npm run prelaunch` first. It finds most leftover placeholders for you.

## Content
- [ ] `npm run prelaunch` reports no placeholders
- [ ] Bio, skills, experience and education are your own
- [ ] Every project is real; the placeholder "Mathematics project" is replaced or deleted
- [ ] Each project has a real screenshot and working live and code links (or the link is left empty)
- [ ] Your photo is in, and it looks right on the phone-width view
- [ ] Résumé is a real PDF and opens after downloading
- [ ] Email address and all four social links are correct and open the right place
- [ ] Spelling checked on every page, including case studies

## Contact form
- [ ] EmailJS keys (VITE_EMAILJS_SERVICE_ID, VITE_EMAILJS_TEMPLATE_ID, VITE_EMAILJS_PUBLIC_KEY) are set in Vercel
- [ ] You sent a test message from the live site and it arrived in your inbox
- [ ] A test message arrives in your inbox
- [ ] Submitting an empty form shows errors and moves focus to the first field
- [ ] The error message appears when you're offline

## Design and devices
- [ ] Checked at 320px, 375px, 768px and a wide desktop width
- [ ] Light and dark themes both look right; the choice survives a reload
- [ ] `npm run contrast` passes (re-run it after any color change)
- [ ] No page scrolls sideways on a phone

## Accessibility
- [ ] You can use the whole site with only the keyboard (`Tab`, `Shift+Tab`, `Enter`, `Esc`)
- [ ] A focus outline is always visible
- [ ] The skip link appears when you press `Tab` first
- [ ] Browser accessibility audit (Chrome Lighthouse, Accessibility) scores 90 or more
- [ ] Every image has meaningful alt text

## SEO and sharing
- [ ] `/sitemap.xml` and `/robots.txt` show your real address
- [ ] View source shows your real address in `<link rel="canonical">`
- [ ] Each page has its own title in the browser tab
- [ ] A link preview shows the share image, title and description
- [ ] The 404 page appears for a made-up address
- [ ] Site added to Google Search Console and the sitemap submitted

## Performance and security
- [ ] Lighthouse on the live mobile site: 90 or more in all four categories
- [ ] Browser console shows no errors, including no Content Security Policy errors
- [ ] The site loads over HTTPS only
- [ ] No secrets, passwords or tokens in the code or in git history
- [ ] `.env` files are not in the repository

## After launch
- [ ] Share the link and ask a friend to test it on their own phone
- [ ] Re-check the contact form from a different device
- [ ] Put the live address in your GitHub profile, LinkedIn and email signature
