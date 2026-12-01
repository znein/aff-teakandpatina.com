// The only file to edit to start earning on this site.
//
// Teak Warehouse's affiliate program runs on Awin (advertiser 123626); every buy link goes through
// Awin's tracker, crediting publisher 2085789, and forwards to the exact product page.
//
// link: paste the affiliate link the merchant gives you (from their affiliate dashboard).
//   Its query string (e.g. ?ref=abc123 or ?sca_ref=1234.xyz) is copied onto every
//   product and collection link on the page, so each one deep-links with your credit.
//
// deepLinkTemplate: only for programs that route clicks through their own tracking
//   domain (ShareASale, Impact, Refersion short links...). Use {url} where the
//   destination page goes, e.g. "https://track.example.com/c/123?u={url}". Add {clickref}
//   where the network takes a sub-ID (Awin: &clickref={clickref}) to label each link in reports.
//   When set, it is used instead of `link`.
window.AFFILIATE = {
  site: "teakandpatina",  // short site name (domain without .com) - first part of each clickref label
  store: "https://teakwarehouse.com",
  link: "",
  deepLinkTemplate: "https://www.awin1.com/cread.php?awinmid=123626&awinaffid=2085789&clickref={clickref}&ued={url}",
  // Amazon Associates tracking ID for this site (e.g. "abc1x2y3z-20"), added as ?tag= to every
  // <a data-amazon> link. Leave "" until the site has its own tracking ID.
  amazonTag: "tea3n5q0p-20"
};
