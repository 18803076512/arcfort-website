import type { MetadataRoute } from "next";
import { getAllApplications } from "@/lib/content/applications";
import { getAllProductCategories } from "@/lib/content/categories";
import { getAllGuides } from "@/lib/content/guides";
import { getAllProducts } from "@/lib/content/products";
import { getSearchEligibleProductImages } from "@/lib/content/product-images";
import { getAllProductSeries, getProductSeriesPath } from "@/lib/content/product-series";
import { rfqWorkbookRevisions } from "@/lib/content/rfq-workbooks";
import { absoluteUrl, siteConfig } from "@/lib/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "/",
    "/products",
    "/applications",
    "/guides",
    "/about",
    "/distributor-supply",
    "/oem-service",
    "/quality-control",
    "/shipping-payment",
    "/downloads",
    "/contact",
    "/privacy",
    "/rfq",
  ];
  const downloadableRoutes = [
    ...rfqWorkbookRevisions,
    {
      path: "/downloads/arcfort-distributor-sourcing-guide.pdf",
      lastModified: siteConfig.contentLastModified,
    },
    {
      path: "/downloads/renqiu-ailesen-welding-catalog.pdf",
      lastModified: siteConfig.catalogLastModified,
    },
  ];
  const categoryRoutes = getAllProductCategories().map((category) => `/products/${category.slug}`);
  const applicationRoutes = getAllApplications().map(
    (application) => `/applications/${application.slug}`,
  );
  const guideRoutes = getAllGuides();
  const seriesRoutes = getAllProductSeries();
  const pageDates: Record<string, string> = {
    "/": siteConfig.homeLastModified,
    "/products": siteConfig.productCenterLastModified,
    "/downloads": siteConfig.downloadsLastModified,
    "/distributor-supply": siteConfig.distributorLandingLastModified,
    "/oem-service": siteConfig.oemLastModified,
    "/guides": siteConfig.guidesLastModified,
    "/about": siteConfig.aboutLastModified,
    "/quality-control": siteConfig.qualityLastModified,
    "/contact": siteConfig.contactLastModified,
  };

  return [
    ...staticRoutes.map((route) => ({
      url: absoluteUrl(route),
      lastModified: pageDates[route] ?? siteConfig.contentLastModified,
    })),
    ...downloadableRoutes.map((route) => ({
      url: absoluteUrl(route.path),
      lastModified: route.lastModified,
    })),
    ...categoryRoutes.map((route) => ({
      url: absoluteUrl(route),
      lastModified: siteConfig.contentLastModified,
    })),
    ...seriesRoutes.map((series) => ({
      url: absoluteUrl(getProductSeriesPath(series)),
      lastModified: series.reviewedDate,
    })),
    ...getAllProducts().map((product) => {
      const route = `/products/${product.categorySlug}/${product.slug}`;
      const images = getSearchEligibleProductImages(product).map(absoluteUrl);

      return {
        url: absoluteUrl(route),
        lastModified: product.modifiedDate,
        ...(images.length > 0 ? { images } : {}),
      };
    }),
    ...applicationRoutes.map((route) => ({
      url: absoluteUrl(route),
      lastModified: siteConfig.contentLastModified,
    })),
    ...guideRoutes.map((guide) => ({
      url: absoluteUrl(`/guides/${guide.slug}`),
      lastModified: guide.modifiedDate,
    })),
  ];
}
