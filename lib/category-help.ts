/**
 * The "Made to order, and repaired too" block on shop department and category
 * pages. One entry per department in content/departments.json. It gives each
 * page real text and links to the matching service pages and guides, so search
 * engines see how the shop and the services fit together. Edit the wording here.
 * Keep to confirmed facts: no prices, turnaround times or warranties.
 */
export type CategoryHelp = {
  /** {item} becomes the category name (or department name) in lower case. */
  made: string;
  repair: string;
  services: { href: string; label: string }[];
  guides: { href: string; label: string }[];
};

const S = {
  sofa: { href: "/services/sofa-repair-upholstery", label: "Sofa repair and upholstery" },
  leather: { href: "/services/leather-sofa-restoration", label: "Leather sofa restoration" },
  recliner: { href: "/services/recliner-repair", label: "Recliner repair" },
  foam: { href: "/services/foam-cushion-replacement", label: "Foam and cushion replacement" },
  restoration: { href: "/services/furniture-restoration", label: "Furniture restoration" },
  wood: { href: "/services/wooden-furniture-repair-polishing", label: "Wooden furniture repair and polishing" },
  custom: { href: "/services/custom-furniture", label: "Custom furniture" },
  cleaning: { href: "/services/furniture-cleaning", label: "Sofa and mattress cleaning" },
  curtains: { href: "/services/curtains-blinds", label: "Curtains and blinds" },
};
const G = (slug: string, label: string) => ({ href: `/resources/${slug}`, label });

export const CATEGORY_HELP: Record<string, CategoryHelp> = {
  "living-room": {
    made: "Every design here is made to order, so {item} can be made in the size, fabric, leather or colour that suits your room. Send a photo of the one you like, the space it needs to fit, and your choice of covering.",
    repair: "Already have living room furniture that has seen better days? We also reupholster sofas and chairs, restore peeling leather, repair recliner mechanisms, replace flat foam, and polish wooden tables and stands.",
    services: [S.sofa, S.leather, S.recliner, S.foam, S.wood],
    guides: [G("repair-or-replace-your-sofa", "Should you repair or replace your sofa?"), G("how-to-choose-upholstery-fabric", "How to choose upholstery fabric")],
  },
  "dining-room": {
    made: "Every design here is made to order, so {item} can be made in the size, wood finish and seat fabric you choose. Send a photo of the one you like and how many people it needs to seat.",
    repair: "We also repair and polish wooden dining sets: loose and wobbly chairs, scratched and faded table tops, and worn seat fabric.",
    services: [S.wood, S.restoration, S.custom],
    guides: [G("how-to-choose-a-dining-table", "How to choose a dining table"), G("how-to-restore-old-dining-chairs", "How to restore old dining chairs"), G("how-to-care-for-wooden-furniture", "How to care for wooden furniture")],
  },
  bedroom: {
    made: "Every design here is made to order, so {item} can be made in your size, fabric or wood finish. Send a photo of the design you like and the size of your room or mattress.",
    repair: "We also restore bedroom furniture: reupholstering headboards and beds, and repairing and polishing wooden beds, wardrobes and drawers.",
    services: [S.custom, S.restoration, S.wood, S.cleaning],
    guides: [G("how-to-spot-quality-furniture", "How to spot quality furniture"), G("how-to-choose-upholstery-fabric", "How to choose upholstery fabric")],
  },
  office: {
    made: "Every design here is made to order, so {item} can be made to fit your office, in the finish and covering you choose. Send a photo of the style you like and the space you have.",
    repair: "We also repair, reupholster and polish furniture, so worn chairs and tired wooden desks can be brought back into use.",
    services: [S.custom, S.restoration, S.wood, S.curtains],
    guides: [G("how-to-spot-quality-furniture", "How to spot quality furniture")],
  },
  storage: {
    made: "Every design here is made to order, so {item} can be made to fit your wall or alcove, in the wood finish you choose. Send a photo of the design and the space it needs to fit.",
    repair: "We also repair and polish wooden storage furniture: loose doors and drawers, scratches, and faded finishes.",
    services: [S.wood, S.restoration, S.custom],
    guides: [G("how-to-care-for-wooden-furniture", "How to care for wooden furniture"), G("how-to-spot-quality-furniture", "How to spot quality furniture")],
  },
  outdoor: {
    made: "Every design here is made to order, so {item} can be made in the size and finish that suits your garden, balcony or patio. Send a photo of the design you like.",
    repair: "We also repair and refinish wooden outdoor furniture that the sun and rain have dulled or loosened.",
    services: [S.wood, S.restoration, S.custom],
    guides: [G("how-to-care-for-wooden-furniture", "How to care for wooden furniture")],
  },
  "soft-furnishings": {
    made: "We make curtains, sheers, blinds and cushions to measure, in the fabric and colour you choose. Send window sizes or photos of the room, and we will suggest fabrics that go with your furniture.",
    repair: "We also reupholster sofas and chairs, so curtains, cushions and seating can be planned together for the whole room.",
    services: [S.curtains, S.sofa, S.cleaning],
    guides: [G("how-to-choose-curtains", "How to choose curtains for your home"), G("how-to-choose-upholstery-fabric", "How to choose upholstery fabric")],
  },
  "custom-furniture": {
    made: "Tell us what you need and we will make it to your size, fabric and colour. Start from a design in our catalogue, a photo you have found, or a sofa you design in our 3D studio.",
    repair: "Not ready for something new? We also repair, reupholster and restore the furniture you already have.",
    services: [S.custom, S.sofa, S.restoration],
    guides: [G("buying-a-custom-sofa", "What to consider when buying a custom sofa"), G("how-to-spot-quality-furniture", "How to spot quality furniture")],
  },
};

export function categoryHelp(department: string, item: string) {
  const h = CATEGORY_HELP[department];
  if (!h) return null;
  return { ...h, made: h.made.replaceAll("{item}", item.toLowerCase()) };
}
