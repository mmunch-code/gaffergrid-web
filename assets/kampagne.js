// Kampagne-token (24. nov, site/kampagne): kommer man til en side med ?ct=navn (fx gaffergrid.com/gaffers/?ct=reel1), får App Store-
// knapperne på siden det ct i stedet for sidens eget, så App Store Connect kan vise, hvilket opslag der gav downloaden.
// Kun knapper, der allerede har pt (provider token, launch.mjs). Ingen cookies, intet gemmes, intet sendes nogen steder hen.
(() => {
  try {
    const ct = (new URLSearchParams(location.search).get("ct") || "").replace(/[^A-Za-z0-9_.-]/g, "").slice(0, 40);
    if (!ct) return;
    document.querySelectorAll("a[data-ct]").forEach((a) => {
      const u = new URL(a.href);
      if (!u.searchParams.has("pt")) return;
      u.searchParams.set("ct", ct);
      a.href = u.toString();
    });
  } catch (e) {}
})();
