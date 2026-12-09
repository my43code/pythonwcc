export const siteGroups = {
  "Explore WCC": [["Home", "/"], ["About WCC", "/about"], ["Vision & Mission", "/vision-mission"], ["History", "/history"], ["Director’s Message", "/director"], ["Leadership", "/leadership"]],
  "Study at WCC": [["Programs", "/programs"], ["Fee Structure", "/fees"], ["Admissions", "/admissions"], ["Apply Online", "/apply"], ["E-Learning", "/e-learning"]],
  "Campus & Community": [["Facilities", "/facilities"], ["Gallery", "/gallery"], ["News & Events", "/news"], ["Alumni", "/alumni"], ["Contact", "/contact"]],
};

export const publicPaths = [...Object.values(siteGroups).flat().map(([, path]) => path), "/sitemap"];
