HELEN COSMETICS WEBSITE
=======================

FILES (all in one flat folder)
  index.html              Home page (hero, best sellers, highlights)
  about.html              About Us (Our Vision, Our Mission, values)
  contact.html            Contact Us (form with validation, Instagram link)
  style.css               Shared stylesheet
  script.js               Language switcher (EN/AR), menu, product details, form validation
  logo.png, logo-light.png  Text-based HELEN COSMETICS logo (dark and light versions)
  perfume.jpg, lipstick.jpg, revolution-palette.jpg, balm-desert.jpg   Product photos

HOW TO RUN LOCALLY
  Unzip, then double-click index.html. No installation needed.
  (Google Fonts load when you are online; without internet the site uses fallback fonts.)

HOW TO UPLOAD (cPanel or any static host)
  1. Open File Manager > public_html (or your site's root folder).
  2. Upload HELEN_COSMETICS_WEBSITE.zip and click Extract.
  3. Move the files out of the HELEN_COSMETICS folder so index.html sits directly in public_html.
  4. Open your domain. All files must stay in the same folder.

THINGS TO EDIT
  - Address and phone: set to Babylon, Hilla, Al-Jamia Street, Toot Frees branch, 07704771535.
    To change them, edit contact.html and the footer of each page (phone number),
    and the f.addr / info.addr.p lines in script.js (address text in both languages).
  - Prices: edit the "modal.price" line in script.js.
  - Text in either language: all wording is in the T object at the top of script.js.
  - Colours: change the variables at the top of style.css.

NOTES
  - The contact form checks the fields in the browser but does not send email, because
    a static site has no server. To receive messages, connect a form service
    (for example Formspree) by setting the form's action attribute, or direct
    customers to Instagram: https://www.instagram.com/helen_no.1/
  - The Instagram page could not be opened while building, so the logo is a text-based
    design with a plum and gold palette. Replace logo.png with the official logo if you
    have it (keep the same file name).
  - The product photos are the supplied images, cropped and resized to one shape.
    Higher-resolution originals will look sharper.
  - The selected language is remembered between pages (localStorage).
