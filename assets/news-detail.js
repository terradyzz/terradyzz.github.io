import news from "./data/news-data.js";
const language = localStorage.getItem("terra-language") === "id" ? "id" : "en";
const item = news.find(entry => entry.id === new URLSearchParams(location.search).get("id"));
const root = document.getElementById("news-article");
const get = value => typeof value === "string" ? value : value?.[language] || value?.en || "";
const make = (tag, cls, value) => { const n=document.createElement(tag); if(cls)n.className=cls; if(value!==undefined)n.textContent=value; return n; };
if (item) { document.title = get(item.title) + " — Terra Dyzz"; root.append(make("p","eyebrow",item.date),make("h1","page-title",get(item.title))); if(item.cover){const img=make("img","news-cover");img.src=item.cover;img.alt="";root.append(img);} const p=make("div","news-content"); get(item.content).split(/\n{2,}/).forEach(part=>p.append(make("p","",part)));root.append(p); } else root.append(make("p","empty-state",language === "id" ? "Berita tidak ditemukan." : "Article not found."));
const b=document.getElementById("language-toggle"); if(b)b.addEventListener("click",()=>{localStorage.setItem("terra-language",language === "en" ? "id" : "en");location.reload();}); const y=document.getElementById("year");if(y)y.textContent=new Date().getFullYear();
