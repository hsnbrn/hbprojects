const apps = [
  {
    name: "Modbus Explorer",
    status: "Yayında",
    summary:
      "Yerel ağdaki Modbus TCP cihazlarını bulur, 502 portunu kontrol eder ve cihaz kimliği bilgilerini okunabilir hale getirir.",
    platforms: ["iOS", "Android"],
    tags: ["Modbus TCP", "Yerel ağ", "Saha aracı"],
    image: "assets/modus-explorer-android.png",
    links: [
      { label: "Detaylar", href: "apps/modbus-explorer.html" },
      { label: "Destek", href: "support/modbus-explorer.html" }
    ]
  },
  {
    name: "modbuSIS",
    status: "Açık kaynak",
    summary:
      "TCP/IP ağlarındaki Modbus cihazlarını tespit eden, kimlik bilgilerini listeleyen GPL-3.0 lisanslı masaüstü araç.",
    platforms: ["Windows", "Python"],
    tags: ["Modbus TCP", "FC43", "Nmap", "GPL-3.0"],
    image: "assets/modbusis-desktop.png",
    links: [
      { label: "GitHub", href: "https://github.com/hsnbrn/modbuSIS" },
      { label: "Kaynak kod", href: "https://github.com/hsnbrn/modbuSIS/blob/main/modbuSIS.py" }
    ]
  },
  {
    name: "SE Loader",
    status: "Geliştirme",
    summary: "Schneider Electric cihazlarının uygulama ve konfigürasyon yedeklerini telefonunuzda tutar; doğrulanmış cihaz profillerinde Backup / Restore ve isteğe bağlı bulut yedekleme sunar.",
    platforms: ["iOS", "Android"],
    tags: ["Backup / Restore", "FTP / FTPS", "Modbus TCP"],
    image: "assets/se-loader/summary-iphone14.png",
    screenshot: true,
    links: [
      { label: "Detaylar", href: "apps/se-loader.html" },
      { label: "Destek", href: "support/se-loader.html" },
      { label: "Gizlilik Politikası", href: "/gizlilik-politikasi" }
    ]
  }

];

const appGrid = document.querySelector("#app-grid");
const footerYear = document.querySelector("#footer-year");

function normalize(value) {
  return value.toLocaleLowerCase("tr");
}

function renderApps() {
  appGrid.innerHTML = "";

  apps.forEach((app) => {
    const card = document.createElement("article");
    card.className = "app-card";
    card.id = normalize(app.name).replaceAll(" ", "-");

    const preview = document.createElement("div");
    preview.className = "app-preview";
    const image = document.createElement("img");
    image.src = app.image;
    image.alt = `${app.name} ekran görüntüsü`;
    if (app.screenshot) {
      const screen = document.createElement("div");
      screen.className = "se-loader-screen";
      screen.append(image);
      preview.append(screen);
    } else {
      preview.append(image);
    }

    const content = document.createElement("div");
    content.className = "app-content";

    const meta = document.createElement("div");
    meta.className = "app-meta";
    [app.status, ...app.platforms].forEach((item) => {
      const tag = document.createElement("span");
      tag.className = "tag";
      tag.textContent = item;
      meta.append(tag);
    });

    const title = document.createElement("h3");
    title.textContent = app.name;

    const summary = document.createElement("p");
    summary.textContent = app.summary;

    const tags = document.createElement("div");
    tags.className = "app-meta";
    app.tags.forEach((item) => {
      const tag = document.createElement("span");
      tag.className = "tag";
      tag.textContent = item;
      tags.append(tag);
    });

    const links = document.createElement("div");
    links.className = "app-links";
    app.links.forEach((link) => {
      const anchor = document.createElement("a");
      anchor.href = link.href;
      anchor.textContent = link.label;
      links.append(anchor);
    });

    content.append(meta, title, summary, tags, links);
    card.append(preview, content);
    appGrid.append(card);
  });
}

footerYear.textContent = `© ${new Date().getFullYear()}`;
renderApps();
