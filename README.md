# ToolMitra

ToolMitra is a static, no-login utility site. Calculators run in the browser. PDF, image and QR data are processed in the browser; downloads are created on the visitor's device. There is no backend, analytics, live ad code or database.

## Build and check

Use Node.js 18 or newer. This site has no npm dependencies.

    node build.mjs
    node test.mjs
    python3 -m http.server 8080 --directory dist

Open http://localhost:8080 to preview. The build output is dist/.

Set the canonical host when building. Replace the sample Pages address with the actual Pages hostname after you create the project:

    SITE_ORIGIN=https://your-project.pages.dev node build.mjs

## Cloudflare Pages through GitHub

1. Push this project to a GitHub repository. A private repository works with Cloudflare Pages.
2. In Cloudflare, open Workers & Pages, choose Create application, then Pages, then Connect to Git.
3. Select the GitHub repository and the main branch.
4. Set the build command to node build.mjs and the build output directory to dist. Leave the root directory as /.
5. Set the SITE_ORIGIN environment variable to the Pages hostname Cloudflare assigns, then deploy again so canonical URLs and sitemap.xml use the real host.
6. Later pushes to the production branch trigger a new deployment.

Cloudflare documents Git integration and build directory settings at:
https://developers.cloudflare.com/pages/get-started/git-integration/
https://developers.cloudflare.com/pages/configuration/build-configuration/

A custom domain is optional and is not included in the zero-cost estimate. Cloudflare's Git integration is selected during project creation; their docs say a Git-integrated project cannot later switch to Direct Upload.

## AKTU calculator assumptions

The default grade-point list is A+ 10, A 9, B+ 8, B 7, C 6, D 5, E 4 and F 0, with score bands 90+, 80–89, 70–79, 60–69, 50–59, 45–49, 40–44 and below 40. This is a reference scale used in AKTU B.Tech ordinance documents; ToolMitra is not an AKTU service. The calculator asks for grade points directly and lets the visitor edit them per course, so a different regulation, program or batch can be entered.

SGPA = sum(course credits × course grade point) / sum(course credits).
CGPA = sum(semester credits × semester SGPA) / sum(semester credits).
The displayed value is rounded to two decimal places. Enter the credit totals counted by the applicable ordinance. Repeat-course treatment, moderation, exemptions, pass rules and program-specific rules are not inferred by the calculator. Confirm official figures against your marksheet and current university rules.

A reference copy of an AKTU B.Tech ordinance with this grading table is published by BIET Jhansi:
https://bietjhs.ac.in/public/uploads/2023/09/BTech-Ordinance_090923.pdf
The grade scheme may differ for other AKTU programs and admission years.

## Privacy and limitations

The site stores only language and theme preferences in local storage. PDF and QR features use open-source scripts bundled in src/assets/vendor. Their JavaScript runs on the visitor's device; selected files and QR text do not go to a third-party library host. Browser file-size and memory limits apply.

The contact page intentionally has no invented contact address. Add a verified business email before launch. The ToolMitra brand and desired Pages slug have not been checked for availability. Ad areas are placeholders and AdSense approval or earnings are not guaranteed.
