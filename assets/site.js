import addons from "./data/addon-index.js";
import news from "./data/news-data.js";
import socialLinks from "./data/social-links.js";

(() => {
  const button = document.getElementById("language-toggle");
  let language = localStorage.getItem("terra-language") === "id" ? "id" : "en";
  const textFor = value => typeof value === "string" ? value : (value?.[language] || value?.en || "");
  const safeDate = value => value && !String(value).startsWith("EDIT ") ? value : (language === "id" ? "Tanggal belum diisi" : "Date not set");
  const el = (tag, className, value) => { const node = document.createElement(tag); if (className) node.className = className; if (value !== undefined) node.textContent = value; return node; };

  function applyLanguage() {
    document.documentElement.lang = language;
    document.querySelectorAll("[data-en][data-id]").forEach(node => { node.innerHTML = node.dataset[language]; });
    if (button) button.textContent = language === "en" ? "ID" : "EN";
    renderAddons(); renderDetail(); renderNews(); renderSocialLinks();
  }

  function renderSocialLinks() {
    const root = document.getElementById("social-links");
    if (!root) return;
    root.replaceChildren();
    const platforms = {
      "youtube.com": { name: "YouTube", icon: "youtube", color: "FF3333" },
      "youtu.be": { name: "YouTube", icon: "youtube", color: "FF3333" },
      "instagram.com": { name: "Instagram", icon: "instagram", color: "E4405F" }
    };
    socialLinks.forEach(item => {
      if (!item?.url) return;
      let parsed;
      try { parsed = new URL(item.url); } catch { return; }
      if (parsed.protocol !== "https:" && parsed.protocol !== "http:") return;
      const host = parsed.hostname.toLowerCase().replace(/^www\./, "");
      const platform = platforms[host] || (host.endsWith(".youtube.com") ? platforms["youtube.com"] : host.endsWith(".instagram.com") ? platforms["instagram.com"] : null);
      if (!platform) return;
      const link = el("a", "social-link");
      link.href = parsed.href;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.setAttribute("aria-label", platform.name);
      link.title = platform.name;
      const icon = el("img", "social-icon");
      icon.src = `https://cdn.simpleicons.org/${platform.icon}/${platform.color}`;
      icon.alt = platform.name;
      icon.width = 24;
      icon.height = 24;
      icon.loading = "lazy";
      link.append(icon);
      root.append(link);
    });
    const section = root.closest(".social-section");
    if (section) section.hidden = root.childElementCount === 0;
  }

  function renderAddons() {
    const grid = document.getElementById("addon-grid"); if (!grid) return;
    grid.replaceChildren();
    addons.forEach(addon => {
      const card = el("article", "addon-card");
      const art = el("div", "card-art");
      if (addon.cover) { const img = el("img", "addon-cover"); img.src = addon.cover; img.alt = addon.name + " cover"; img.loading = "lazy"; img.onerror = () => { img.remove(); art.classList.add("no-cover"); }; art.append(img); }
      else art.classList.add("no-cover");
      const body = el("div", "card-body"); body.append(el("span", "tag", addon.category || "Add-on"));
      body.append(el("h2", "", addon.name)); body.append(el("p", "", textFor(addon.description)));
      const link = el("a", "text-link", language === "id" ? "Lihat detail →" : "View details →"); link.href = `addon-detail.html?id=${encodeURIComponent(addon.id)}`; body.append(link);
      card.append(art, body); grid.append(card);
    });
    if (!addons.length) grid.append(el("div", "empty-state", language === "id" ? "Belum ada add-on yang ditambahkan." : "No add-ons have been added yet."));
  }

  function renderChangelog(target, path) {
    if (!target) return;
    target.replaceChildren();
    if (!path) { target.append(el("p", "empty-note", language === "id" ? "Catatan perubahan belum tersedia untuk versi ini." : "No changelog is available for this version.")); return; }
    fetch(path).then(response => { if (!response.ok) throw new Error("Changelog not found"); return response.text(); }).then(raw => {
      target.replaceChildren();
      const lines = raw.replace(/\r/g, "").split("\n"); let list = null;
      const flush = () => { if (list) { target.append(list); list = null; } };
      for (const line of lines) {
        const trimmed = line.trim();
        if (!trimmed) { flush(); continue; }
        const heading = trimmed.match(/^===\s*(.*?)\s*===$/);
        if (heading) { flush(); target.append(el("h3", "changelog-heading", heading[1])); continue; }
        if (trimmed.startsWith("•")) { if (!list) list = el("ul", "changelog-items"); list.append(el("li", "", trimmed.slice(1).trim())); continue; }
        flush();
        const subtitle = el("h4", "changelog-subtitle", trimmed); target.append(subtitle);
      }
      flush();
      if (!raw.trim()) target.append(el("p", "empty-note", language === "id" ? "Berkas changelog kosong." : "The changelog file is empty."));
    }).catch(() => target.append(el("p", "empty-note", language === "id" ? "Changelog tidak dapat dimuat." : "Changelog could not be loaded.")));
  }

  function renderDetail() {
    const root = document.getElementById("detail-content"); if (!root) return;
    const id = new URLSearchParams(location.search).get("id") || addons[0]?.id;
    const addon = addons.find(item => item.id === id);
    root.replaceChildren();
    if (!addon) { root.append(el("div", "empty-state", language === "id" ? "Add-on tidak ditemukan." : "Add-on not found.")); return; }
    document.title = `${addon.name} — Terra Dyzz`;
    const eyebrow = el("p", "eyebrow", `${addon.category || "ADD-ON"} / TERRA DYZZ`);
    const title = el("h1", "page-title", addon.name);
    const intro = el("p", "page-intro", textFor(addon.description));
    const banner = el("div", "detail-banner");
    if (addon.cover) { const img = el("img", "detail-cover"); img.src = addon.cover; img.alt = addon.name + " cover"; img.onerror = () => img.remove(); banner.append(img); }
    else banner.append(el("span", "", "TERRA DYZZ"));
    const columns = el("div", "detail-columns"); const section = el("section");
    section.append(el("p", "eyebrow", language === "id" ? "RINGKASAN" : "OVERVIEW"));
    section.append(el("h2", "", language === "id" ? "Tentang proyek ini" : "About this project"));
    section.append(el("p", "", textFor(addon.description)));
    const releaseHeading = el("div", "release-heading"); releaseHeading.append(el("h2", "", language === "id" ? "Catatan perubahan" : "Changelog"));
    const label = el("label", "version-picker"); label.append(el("span", "", language === "id" ? "Versi" : "Version"));
    const select = el("select", ""); select.setAttribute("aria-label", "Select add-on version");
    (addon.versions || []).forEach(v => { const option = el("option", "", "v" + v.version); option.value = v.version; select.append(option); }); label.append(select); releaseHeading.append(label); section.append(releaseHeading);
    const date = el("p", "release-date"); const changelog = el("div", "changelog-content"); section.append(date, changelog);
    const aside = el("aside", "download-panel"); aside.append(el("p", "eyebrow", language === "id" ? "BERKAS TERSEDIA" : "AVAILABLE FILES")); aside.append(el("h2", "", language === "id" ? "Unduhan" : "Downloads")); aside.append(el("p", "download-intro", language === "id" ? "Pilih berkas yang sesuai dengan versi Minecraft Anda." : "Choose the file that matches your Minecraft version.")); const downloads = el("div", "download-list"); aside.append(downloads);
    function selectVersion() {
      const version = (addon.versions || []).find(v => v.version === select.value); if (!version) return;
      date.textContent = safeDate(version.date); renderChangelog(changelog, version.changelog);
      downloads.replaceChildren();
      (version.downloads || []).forEach(file => {
        const [name, type, compatibility, provider, url] = file; const card = el("article", "download-item"); card.append(el("h3", "", name || type || "Download"));
        const meta = el("div", "download-meta"); [type, compatibility].filter(Boolean).forEach(value => meta.append(el("span", "", value))); card.append(meta);
        if (provider) card.append(el("p", "download-provider", (language === "id" ? "Penyedia: " : "Provider: ") + provider));
        if (url && /^https?:\/\//i.test(url)) { const a = el("a", "download-link", language === "id" ? "Unduh berkas ↗" : "Download file ↗"); a.href = url; a.target = "_blank"; a.rel = "noopener noreferrer"; card.append(a); }
        else card.append(el("span", "download-unavailable", language === "id" ? "Tautan belum ditambahkan" : "Download link not added yet"));
        downloads.append(card);
      });
      if (!(version.downloads || []).length) downloads.append(el("p", "empty-note", language === "id" ? "Belum ada berkas unduhan." : "No downloads listed."));
    }
    if (!(addon.versions || []).length) { select.disabled = true; date.textContent = language === "id" ? "Belum ada versi yang diterbitkan." : "No versions published yet."; }
    else { select.value = addon.versions[0].version; select.addEventListener("change", selectVersion); }
    columns.append(section, aside); root.append(eyebrow, title, intro, banner, columns);
    if (addon.versions?.length) selectVersion();
  }

  function renderNews() {
    const grid = document.getElementById("news-grid"); if (!grid) return;
    grid.replaceChildren();
    news.forEach(item => {
      const card = el("article", "addon-card"); const art = el("div", "card-art");
      if (item.cover) { const img = el("img", "addon-cover"); img.src = item.cover; img.alt = ""; img.loading = "lazy"; art.append(img); } else art.classList.add("no-cover");
      const body = el("div", "card-body"); body.append(el("span", "tag", item.date || "News")); body.append(el("h2", "", textFor(item.title))); body.append(el("p", "", textFor(item.summary)));
      if (item.content) { const link = el("a", "text-link", language === "id" ? "Baca berita →" : "Read article →"); link.href = `news-detail.html?id=${encodeURIComponent(item.id)}`; body.append(link); }
      card.append(art, body); grid.append(card);
    });
    if (!news.length) { const empty = el("div", "empty-state"); empty.append(el("h2", "", language === "id" ? "Belum ada berita" : "Nothing published yet")); empty.append(el("p", "", language === "id" ? "Berita baru akan muncul di sini setelah diterbitkan." : "New articles will appear here when published.")); grid.append(empty); }
  }

  if (button) button.addEventListener("click", () => { language = language === "en" ? "id" : "en"; localStorage.setItem("terra-language", language); applyLanguage(); });
  const year = document.getElementById("year"); if (year) year.textContent = new Date().getFullYear();
  applyLanguage();
})();
