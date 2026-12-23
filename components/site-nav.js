const LINKS = [
    { label: "about", href: "/about/" },
    { label: "work", href: "/work/" },
    { label: "contact me", href: "/contact/" },
    { label: "other stuff", href: "/other/" },
];

function normalizePath(pathname) {
    return pathname.replace(/index\.html$/, "").replace(/\/+$/, "") || "/";
}

class SiteNav extends HTMLElement {
    connectedCallback() {
        if (this.dataset.rendered === "true") return;
        this.dataset.rendered = "true";

        const currentPath = normalizePath(window.location.pathname);

        const links = LINKS.map(({ label, href }) => {
            const isCurrent = normalizePath(href) === currentPath;
            const current = isCurrent ? ' aria-current="page"' : "";
            return `<li><a href="${href}"${current}>${label}</a></li>`;
        }).join("");

        this.innerHTML = `
            <header class="site-header">
                <a class="site-title" href="/">Shanti Mathias</a>
                <nav aria-label="Main">
                    <ul>${links}</ul>
                </nav>
            </header>

            <hr class="nav-break">
        `;
    }
}

customElements.define("site-nav", SiteNav);
