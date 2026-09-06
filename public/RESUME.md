# Résumé

The Contact slide links to **`/akhil-abhilash-k-resume.pdf`**, so drop the PDF
in this folder under exactly that name:

    public/akhil-abhilash-k-resume.pdf

Anything in `public/` is copied to the site root at build time, so it will be
served from your own domain — no GitHub raw URL needed, and it deploys with
everything else.

Until that file exists the Résumé card 404s. If you'd rather use a different
filename, change `PERSON.resume` in `src/data/content.ts` to match; the
browser saves it as `Akhil-Abhilash-K.pdf` either way (the `download`
attribute on the link sets that).
