const copyrightYear = document.querySelector("[data-copyright-year]");
const footerWorks = document.querySelector("#footer-works");

copyrightYear.textContent = new Date().getFullYear();
copyrightYear.dateTime = String(new Date().getFullYear());

if (footerWorks && window.works) {
  const recentWorks = window.works.slice(-3).reverse();
  footerWorks.replaceChildren(...recentWorks.map((work) => {
    const link = document.createElement("a");
    link.href = `work.html?work=${encodeURIComponent(work.slug)}`;
    link.textContent = work.title;
    return link;
  }));
}
