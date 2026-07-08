import { useEffect, useState } from "react";

const widgetConfig = {
  shellUrl:
    import.meta.env.VITE_WIDGET_SHELL_URL ?? "http://localhost:5173/shell.js",
  apiUrl: import.meta.env.VITE_WIDGET_API_URL ?? "http://localhost:8080",
  key: import.meta.env.VITE_WIDGET_KEY ?? "wk_demo",
};

const products = [
  {
    name: "Ceramic mug",
    body: "Small-batch glaze with a clean everyday shape.",
    swatch: "clay",
  },
  {
    name: "Linen tote",
    body: "Soft structured carry for market runs and daily errands.",
    swatch: "leaf",
  },
  {
    name: "Desk tray",
    body: "Minimal organizer for keys, cards, and tiny essentials.",
    swatch: "ink",
  },
];

function useOmniChatWidget() {
  const [status, setStatus] = useState("Loading");

  useEffect(() => {
    if (!widgetConfig.shellUrl || !widgetConfig.apiUrl) {
      setStatus("Missing config");
      return undefined;
    }

    const script = document.createElement("script");
    script.async = true;
    script.src = widgetConfig.shellUrl;
    script.dataset.widgetKey = widgetConfig.key;
    script.dataset.apiUrl = widgetConfig.apiUrl;
    script.onload = () => setStatus("Loaded");
    script.onerror = () => setStatus("Failed");
    document.head.appendChild(script);

    return () => {
      script.remove();
      const frame = document.querySelector('iframe[title="OmniChat"]');
      frame?.remove();
      delete window.__omniMounted;
    };
  }, []);

  return status;
}

export default function App() {
  const widgetStatus = useOmniChatWidget();

  return (
    <>
      <header className="topbar">
        <a className="brand" href="/">
          My Host Shop
        </a>
        <nav aria-label="Primary navigation">
          <a href="#products">Products</a>
          <a href="#orders">Orders</a>
          <a href="#support">Support</a>
        </nav>
      </header>

      <main>
        <section className="hero">
          <div className="hero-copy">
            <p className="eyebrow">React customer website</p>
            <h1>Handmade goods, packed fresh every morning.</h1>
            <p>
              This React page represents the merchant site. It embeds the
              standalone OmniChat widget from another origin and proves the
              allowlist flow.
            </p>
            <div className="actions">
              <a className="button primary" href="#products">
                Shop new arrivals
              </a>
              <a className="button secondary" href="#support">
                Contact support
              </a>
            </div>
          </div>

          <div className="hero-panel" aria-label="Order summary preview">
            <div className="metric">
              <span>Today</span>
              <strong>24 orders</strong>
            </div>
            <div className="metric">
              <span>Average response</span>
              <strong>2 min</strong>
            </div>
            <div className="metric">
              <span>Widget status</span>
              <strong>{widgetStatus}</strong>
            </div>
          </div>
        </section>

        <section className="section" id="products">
          <div>
            <p className="eyebrow">Products</p>
            <h2>Popular picks</h2>
          </div>
          <div className="product-grid">
            {products.map((product) => (
              <article className="product" key={product.name}>
                <span className={`swatch ${product.swatch}`} />
                <h3>{product.name}</h3>
                <p>{product.body}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section support" id="support">
          <div>
            <p className="eyebrow">Support</p>
            <h2>Need help with an order?</h2>
            <p>
              Open the chat bubble in the bottom-right corner. If this host is
              allowlisted, the API returns widget config. If not, the widget
              shows the blocked state.
            </p>
          </div>
        </section>
      </main>
    </>
  );
}
