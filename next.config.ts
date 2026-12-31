import type { NextConfig } from "next";
import { withBotId } from "botid/next/config";
import {
  heldProductSeriesRedirects,
  legacyCategoryProductRedirects,
  legacyCategoryRedirects,
  legacyProductRedirects,
} from "./lib/content/product-redirects";
import { siteConfig } from "./lib/content/site";
import { productImageAssets } from "./lib/data/product-image-assets";
import { getProductImageHold } from "./lib/content/product-image-holds";
import visualChecks from "./data/evidence/product-image-visual-checks.json";

// Restrict the optimizer too, including requests for previously cached images.
// Short groups keep the compiled matchers small for Vercel and stay within
// Next's 25-pattern limit. Next adds its own static import pattern.
const productImageNames = productImageAssets
  .filter(
    (asset) =>
      Object.hasOwn(visualChecks, asset.assetId) &&
      asset.publicationStatus !== "blocked" &&
      !getProductImageHold(asset.publicPath),
  )
  .map(({ publicPath }) => {
    if (!/^\/images\/products\/[A-Za-z0-9_-]+\.(?:jpe?g|avif|png|webp)$/.test(publicPath)) {
      throw new Error("Expected a literal product image filename.");
    }
    return publicPath.slice("/images/products/".length);
  });
const productImagePatterns = [];
for (let start = 0; start < productImageNames.length; start += 3) {
  const names = productImageNames.slice(start, start + 3);
  const pattern = names.length === 1 ? names[0] : "{" + names.join(",") + "}";
  productImagePatterns.push({ pathname: "/images/products/" + pattern, search: "" });
}

const isDevelopment = process.env.NODE_ENV === "development";
const analyticsScriptOrigin = "https://www.googletagmanager.com";
const analyticsCollectionOrigins = [
  "https://*.google-analytics.com",
  "https://*.analytics.google.com",
];
const contentSecurityPolicy = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDevelopment ? " 'unsafe-eval'" : ""} ${analyticsScriptOrigin}`,
  "script-src-attr 'none'",
  "style-src 'self' 'unsafe-inline'",
  `img-src 'self' blob: data: ${analyticsScriptOrigin} ${analyticsCollectionOrigins[0]}`,
  "font-src 'self' data:",
  `connect-src 'self'${isDevelopment ? " ws: wss:" : ""} ${analyticsScriptOrigin} ${analyticsCollectionOrigins.join(" ")}`,
  "media-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  "frame-src 'none'",
  "manifest-src 'self'",
  "worker-src 'self' blob:",
  ...(isDevelopment ? [] : ["upgrade-insecure-requests"]),
].join("; ");

const securityHeaders = [
  {
    key: "Content-Security-Policy",
    value: contentSecurityPolicy,
  },
  {
    key: "X-Content-Type-Options",
    value: "nosniff",
  },
  {
    key: "X-Frame-Options",
    value: "DENY",
  },
  {
    key: "Referrer-Policy",
    value: "strict-origin-when-cross-origin",
  },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), browsing-topics=()",
  },
  {
    key: "Cross-Origin-Opener-Policy",
    value: "same-origin",
  },
  {
    key: "X-DNS-Prefetch-Control",
    value: "on",
  },
  {
    key: "X-Permitted-Cross-Domain-Policies",
    value: "none",
  },
  {
    key: "X-XSS-Protection",
    value: "0",
  },
] as const;

const nextConfig: NextConfig = {
  // Test-only runtimes are installed separately; full CI typechecking still uses tsconfig.json.
  typescript: { tsconfigPath: "tsconfig.build.json" },
  // The disposable PDF child loads its dependencies independently of the route bundle.
  outputFileTracingIncludes: {
    "/console/documents/{upload,inspect}": [
      "./lib/console/document-parser.mjs",
      "./node_modules/pdf-lib/**/*",
      "./node_modules/@pdf-lib/**/*",
      "./node_modules/pako/**/*",
      "./node_modules/tslib/**/*",
    ],
  },
  logging: { incomingRequests: { ignore: [/^\/console(?:\/|\?|$)/] } },
  compress: true,
  poweredByHeader: false,
  images: {
    localPatterns: [{ pathname: "/images/site/**", search: "" }, ...productImagePatterns],
    deviceSizes: [
      384, 390, 430, 640, 750, 828, 1080, 1200, 1440, 1600, 1920, 2048, 2560, 2880, 3840,
    ],
    formats: ["image/avif", "image/webp"],
    imageSizes: [16, 32, 48, 64, 96, 128, 256],
    qualities: [75, 88, 90],
    minimumCacheTTL: 86400,
  },
  async redirects() {
    return [
      ...legacyCategoryProductRedirects.map(({ source, destination }) => ({
        source,
        destination,
        permanent: true,
      })),
      ...legacyCategoryRedirects.flatMap(({ sourceCategorySlug, destinationCategorySlug }) => [
        {
          source: `/products/${sourceCategorySlug}`,
          destination: `/products/${destinationCategorySlug}`,
          permanent: true,
        },
        {
          source: `/products/${sourceCategorySlug}/:path+`,
          destination: `/products/${destinationCategorySlug}/:path+`,
          permanent: true,
        },
      ]),
      ...legacyProductRedirects.map(({ categorySlug, productSlug, destination }) => ({
        source: `/products/${categorySlug}/${productSlug}`,
        destination,
        permanent: true,
      })),
      ...heldProductSeriesRedirects.map(({ categorySlug, seriesSlug, destination }) => ({
        source: `/products/${categorySlug}/series/${seriesSlug}`,
        destination,
        permanent: false,
      })),
    ];
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: securityHeaders.map((header) => ({ ...header })),
      },
      {
        source: "/console/:path*",
        headers: [
          { key: "X-Robots-Tag", value: "noindex, nofollow, noarchive" },
          { key: "Cache-Control", value: "private, no-store, max-age=0" },
          { key: "Referrer-Policy", value: "no-referrer" },
        ],
      },
      {
        source: "/downloads/arcfort-distributor-sourcing-guide.pdf",
        headers: [
          {
            key: "Link",
            value: `<${siteConfig.url}/downloads/arcfort-distributor-sourcing-guide.pdf>; rel="canonical"`,
          },
        ],
      },
      {
        source: "/downloads/renqiu-ailesen-welding-catalog.pdf",
        headers: [
          {
            key: "Link",
            value: `<${siteConfig.url}/downloads/renqiu-ailesen-welding-catalog.pdf>; rel="canonical"`,
          },
        ],
      },
      {
        source: "/downloads/arcfort-public-product-list.csv",
        headers: [{ key: "X-Robots-Tag", value: "noindex" }],
      },
      {
        source: "/downloads/arcfort-rfq-template.csv",
        headers: [{ key: "X-Robots-Tag", value: "noindex" }],
      },
      {
        source: "/downloads/arcfort-tig-torch-switch-identification.csv",
        headers: [{ key: "X-Robots-Tag", value: "noindex" }],
      },
    ];
  },
};

export default withBotId(nextConfig);
