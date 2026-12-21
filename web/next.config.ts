import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./i18n/request.ts");

/** On every response. Scripts are not restricted here: a script-src policy needs nonces, which would end static pages. */
const securityHeaders = [
  { key: "Content-Security-Policy", value: "frame-ancestors 'none'; object-src 'none'; base-uri 'self'; form-action 'self'" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  // YouTube's player refuses to run without a referrer, so not "no-referrer".
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  typedRoutes: false,
  // The share cards read the font off disk; without this it is not traced into the deployment.
  outputFileTracingIncludes: {
    "/[locale]/opengraph-image": ["./assets/**"],
    "/[locale]/event/[slug]/opengraph-image": ["./assets/**"],
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
  // /timeline was its own page until ADR-024 folded it into the home globe. The address has been
  // shared and linked to, so it keeps working rather than turning into a 404.
  async redirects() {
    return [
      { source: "/:locale(en|ru|ky|tr)/timeline", destination: "/:locale", permanent: true },
      { source: "/timeline", destination: "/", permanent: true },
    ];
  },
};

export default withNextIntl(nextConfig);
