MINI MAJORS — CHRISTMAS 2026 WEBSITE ADD-ON

IMPORTANT:
This is an ADD-ON for your existing Mini Majors Dance Crew website.
It does not replace your existing homepage, dance crew information, pictures,
videos, gallery, stylesheets or scripts.

WHAT IT ADDS:
- A black, red and gold Christmas 2026 booking banner.
- Promotes hiring Mini Majors dancers for Christmas parties, corporate events,
  weddings and private celebrations.
- Buttons that take visitors to the existing booking area (#book).

FILES:
- christmas-addon.css
- christmas-addon.js

HOW TO ADD IT TO YOUR EXISTING GITHUB WEBSITE:
1. Download and extract this ZIP.
2. In your existing GitHub repository (mini-majors), click Add file > Upload files.
3. Upload BOTH christmas-addon.css and christmas-addon.js to the repository root.
4. Open index.html in GitHub and click the pencil (Edit) button.
5. Find the closing </head> tag. Just BEFORE it, add:
   <link rel="stylesheet" href="christmas-addon.css">
6. Find the closing </body> tag. Just BEFORE it, add:
   <script src="christmas-addon.js"></script>
7. Click Commit changes.
8. Wait a few minutes, then refresh your existing website.

The add-on inserts the Christmas promotion after the existing <header>.
It leaves the existing booking form and other site content in place.

NOTE:
The website's existing booking form currently prepares an enquiry for download
rather than sending a booking automatically. This add-on does not change that.
