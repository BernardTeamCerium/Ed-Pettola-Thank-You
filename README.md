# Edward Pettola: Thank You page

Static page shown to new clients. No build step: upload `index.html`, `style.css`, `script.js` and `assets/` together to any web host.

The "Tell Me About You" form emails notes to epettola@alliedelite.com through FormSubmit. The first note sent from a new web address triggers a one-time activation email to that inbox; notes are not delivered until its link is clicked.

When changing `style.css` or `script.js`, raise the `?v=` number in `index.html` so browsers fetch the new file.
