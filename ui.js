// Shows the newest released version on a project site, for example <dd data-release="Passband">2.5.0</dd>.
// The number already in the page stays if GitHub cannot be reached.
for (const e of document.querySelectorAll('[data-release]')) {
  fetch(`https://api.github.com/repos/M4TDOA/${e.dataset.release}/releases/latest`)
    .then(r => r.ok ? r.json() : null)
    .then(r => { if (r && /^v?\d[\w.-]*$/.test(r.tag_name)) e.textContent = r.tag_name.replace(/^v/, ''); })
    .catch(() => {});
}
