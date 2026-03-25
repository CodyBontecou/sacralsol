export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const pathname = url.pathname;

    const tryFetch = async (path) => {
      const assetUrl = new URL(request.url);
      assetUrl.pathname = path;
      return env.ASSETS.fetch(new Request(assetUrl.toString(), request));
    };

    if (pathname === "/") {
      return tryFetch("/index.html");
    }

    const direct = await tryFetch(pathname);
    if (direct.status !== 404) {
      return direct;
    }

    const hasExtension = pathname.split("/").pop()?.includes(".");
    if (!hasExtension) {
      const htmlResponse = await tryFetch(`${pathname}.html`);
      if (htmlResponse.status !== 404) {
        return htmlResponse;
      }

      const nestedIndexResponse = await tryFetch(`${pathname.replace(/\/$/, "")}/index.html`);
      if (nestedIndexResponse.status !== 404) {
        return nestedIndexResponse;
      }
    }

    return new Response("Not found", { status: 404 });
  },
};
