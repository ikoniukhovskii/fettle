// Neighbourhood pages: /areas → /areas/<region> → /areas/<region>/<neighbourhood>.
// Each neighbourhood has its own local copy (the homes there, the jobs they tend to need),
// its postcodes, and a centre point used for the distance / travel-charge line and the hub map.
// To add a neighbourhood: add it to HOODS with an existing region slug. Pages, links,
// footer, sitemap and the postcode-checker link all pick it up automatically.
import { milesFromBase, travelBand } from './travel';
import { MORE_REGIONS, MORE_HOODS } from './areas-more';

export type Region = { slug: string; name: string; short: string; lede: string; intro: string };
export type Job = { title: string; text: string };
export type Hood = {
  slug: string;
  name: string;
  region: string; // Region.slug
  postcodes: string[]; // outward codes this page answers for
  lat: number;
  lon: number;
  core?: boolean; // one of the six closest to the base
  title: string; // <title>
  description: string; // meta description, ≤ 160 chars
  lede: string;
  homes: string; // the homes here, 2–3 sentences
  jobs: Job[]; // what we're often asked to do here
  near: string[]; // neighbouring hood slugs
  outer?: boolean; // "More areas" – drawn as a smaller dot on the map, labelled only when zoomed in
  covers?: string[]; // smaller neighbourhoods this page also answers for (named on the page, for people searching them)
  local?: string[]; // "Living in <name>" – 2–3 short paragraphs of genuine local detail (streets, housing, typical upkeep)
};

export const MAIN_REGIONS: Region[] = [
  {
    slug: 'southwest-london',
    name: 'Southwest London',
    short: 'Southwest',
    lede: 'Home turf. We’re based in Chelsea, so from the King’s Road down to Wimbledon these homes are a short drive away – and there’s never a travel charge.',
    intro:
      'From the King’s Road to Clapham Common: period terraces, mansion blocks and riverside flats, looked after by the same small team that’s based just around the corner.',
  },
  {
    slug: 'west-london',
    name: 'West London',
    short: 'West',
    lede: 'Kensington, Notting Hill and along to Hammersmith – stucco, garden squares and Victorian villas, all within a short drive of our base.',
    intro:
      'Grand terraces, mansion flats and family houses that reward careful, tidy work. There’s never a travel charge here – or anywhere else we cover.',
  },
  {
    slug: 'central-london',
    name: 'Central London',
    short: 'Central',
    lede: 'Pimlico, Belgravia and Westminster – period homes and mansion blocks where neat work and a quiet team matter.',
    intro:
      'Listed terraces, mews houses and serviced blocks with porters and set working hours. We fit around building rules and leave things as we found them – only working.',
  },
];

export const MAIN_HOODS: Hood[] = [
  // ---------------- Southwest ----------------
  {
    slug: 'chelsea',
    name: 'Chelsea',
    region: 'southwest-london',
    postcodes: ['SW3', 'SW10'],
    lat: 51.4875,
    lon: -0.1687,
    core: true,
    title: 'Handyman in Chelsea SW3 & SW10 – Repairs & Home Maintenance | Fettle London',
    description: 'Handyman and home maintenance in Chelsea, SW3 and SW10. Based around the corner – no travel charge, free 10-minute video quote, same faces every visit.',
    lede: 'We’re based in Chelsea, so for homes from the King’s Road to Cheyne Walk we’re only ever a few minutes away.',
    homes:
      'Chelsea is Georgian and Victorian terraces, red-brick mansion blocks and tucked-away mews houses. Period details – cornicing, sash windows, panelled doors – are part of the charm, and they need a careful hand. Many buildings sit in conservation areas, so we keep work inside and like-for-like.',
    jobs: [
      { title: 'Sash windows & doors', text: 'Sticking sashes eased, cords and draught strips sorted, panelled doors rehung.' },
      { title: 'Period plaster', text: 'Cracks, cornicing and ceiling roses patched and made good before painting.' },
      { title: 'Mansion-flat plumbing', text: 'Dripping taps, running toilets and tired sealant, sorted without disturbing the neighbours.' },
      { title: 'Pictures, mirrors & shelves', text: 'Heavy mirrors and art hung level and secure on lath, plaster or brick.' },
      { title: 'Seasonal look-over', text: 'Gutters, radiators and the small things checked before winter sets in.' },
      { title: 'End of tenancy', text: 'Flats handed back spotless, with the touch-ups agents look for done in the same visit.' },
    ],
    local: [
      'Chelsea changes character every few streets. Around Sloane Square and Cadogan Square it’s tall red-brick Victorian houses, most now split into flats; along Cheyne Walk and the lanes behind it are Georgian houses, many of them listed; and off the King’s Road, squares like Paultons Square are lined with neat early-Victorian terraces. Between them sit red-brick mansion blocks and quiet mews.',
      'West of Beaufort Street, in SW10 – our own patch – the tall stucco and brick houses around Redcliffe Square are mostly divided into flats, and down towards World’s End and Lots Road older terraces sit next to estates and newer riverside blocks. The work follows the buildings: sash windows that stick or rattle, cracked lath-and-plaster ceilings, damp patches and blocked lightwell drains in lower-ground flats, and in mansion blocks, plumbing and sealant jobs done within the building’s rules on working hours.',
      'Most of Chelsea is covered by conservation areas, and listed homes can need consent even for some changes inside. Before altering windows, doors, railings or anything on the front, check with Kensington and Chelsea Council. Our work stays on the repair side of that line – easing and re-cording sashes, patching plaster like for like – so the house keeps the details it’s known for.',
    ],
    near: ['fulham', 'south-kensington', 'earls-court', 'battersea', 'belgravia'],
  },
  {
    slug: 'fulham',
    name: 'Fulham',
    region: 'southwest-london',
    postcodes: ['SW6'],
    lat: 51.479,
    lon: -0.199,
    core: true,
    title: 'Handyman in Fulham SW6 – Repairs, Painting & Plumbing | Fettle London',
    description: 'Handyman services in Fulham, SW6: repairs, painting, plumbing and odd jobs. No travel charge, free 10-minute video quote, same small team every visit.',
    lede: 'From Parsons Green to the river, Fulham is just down the road from our base – no travel charge, and we can usually fit you in the same week.',
    homes:
      'Fulham is street after street of Victorian terraces, many split into flats and many with loft or kitchen extensions. They’re lovely family homes that see a lot of wear – doors, floors, gardens and bathrooms all work hard.',
    jobs: [
      { title: 'Family-home odd jobs', text: 'The list that builds up: shelves, curtain poles, blinds, door handles and flat-pack.' },
      { title: 'Bathroom refresh', text: 'Resealing baths and showers, regrouting and replacing tired taps.' },
      { title: 'Garden & fences', text: 'Leaning fence panels, sticking gates and decking repaired; patios jet washed.' },
      { title: 'Painting & decorating', text: 'Hallways, stairs and landings – the hardest-working rooms – brought back.' },
      { title: 'Floors & skirting', text: 'Creaky boards fixed, skirting and thresholds replaced, tiles repaired.' },
      { title: 'Carpet cleaning', text: 'Stairs and bedrooms deep cleaned, often in the same visit as other jobs.' },
    ],
    local: [
      'Around Parsons Green the streets are classic late-Victorian terraces, and the Peterborough Estate between the green and the New King’s Road is a conservation area known for its red brick, decorative detailing and original stained glass in the front doors. Further north, the Munster Village streets off Munster Road are tighter rows of two-storey terraces – the kind of house where a loft conversion or a kitchen extension has usually already happened.',
      'Down towards the river, Sands End mixes older terraced streets with the newer blocks around Imperial Wharf and Chelsea Harbour. The terraces want period care – sash windows that stick, cast-iron gutters, cracked plaster on lath ceilings and front paths that heave – while the flats are more often about mounting, sealant, extractor fans and the small snags that never got fixed.',
      'If you live in one of Fulham’s conservation areas, it’s worth checking with Hammersmith & Fulham Council before changing anything on the front of the house, such as windows, doors or railings. For repairs we work like for like, so a sash gets eased and re-corded rather than swapped, and the street keeps the look it’s known for.',
    ],
    near: ['chelsea', 'earls-court', 'putney', 'hammersmith', 'wandsworth'],
  },
  {
    slug: 'battersea',
    name: 'Battersea',
    region: 'southwest-london',
    postcodes: ['SW11'],
    lat: 51.47,
    lon: -0.164,
    core: true,
    title: 'Handyman in Battersea SW11 – Home Repairs & Maintenance | Fettle London',
    description: 'Handyman and home maintenance in Battersea, SW11. Just over the river from our Chelsea base – no travel charge and a free 10-minute video quote.',
    lede: 'Just across Albert or Battersea Bridge from our base, so Battersea homes get us quickly and never pay a travel charge.',
    homes:
      'Battersea mixes Victorian terraces between the commons, mansion blocks around the park and newer riverside apartments. Older houses need period care; newer flats tend to need fitting, mounting and the snags nobody fixed.',
    jobs: [
      { title: 'New-build snags', text: 'Doors that don’t close, sealant gaps and loose fittings put right.' },
      { title: 'TV & shelving', text: 'TVs mounted with cables hidden, shelves fixed into stud or concrete walls.' },
      { title: 'Terrace repairs', text: 'Sash windows, floorboards and plaster made good in Victorian homes.' },
      { title: 'Appliance plumbing', text: 'Washing machines and dishwashers connected and leak-tested.' },
      { title: 'Painting', text: 'Rooms, woodwork and whole flats repainted between tenants or before a sale.' },
      { title: 'End of tenancy', text: 'Deep clean, carpets and the small repairs, so you get your deposit back.' },
    ],
    local: [
      'Facing Battersea Park, the long red-brick mansion blocks of Prince of Wales Drive and Albert Bridge Road are some of the area’s best-known flats – high ceilings, big sash windows and shared hallways. South of the railway, the streets “between the commons” – the stretch between Clapham Common and Wandsworth Common, around Northcote Road – are row after row of Victorian family terraces, most with a loft or kitchen extension added along the way.',
      'Near Lavender Hill, the Shaftesbury Park Estate is a conservation area of small two-storey terraced cottages, built in the 1870s as homes for working families and still known for their neat, matching fronts. Along the river, the flats around Battersea Power Station and Nine Elms are a different world again: concrete walls and fittings that need the right fixings rather than a quick plug and screw.',
      'The work follows the buildings. In the terraces and mansion blocks it’s sash windows that stick or rattle, cracked plaster, tired floorboards and old plumbing; in the newer blocks it’s mounting, sealant, extractor fans and the snags that outlasted the defects period. If your home is in one of Battersea’s conservation areas, check with Wandsworth Council before changing windows, doors or anything on the front – our repairs stay like for like.',
    ],
    near: ['chelsea', 'clapham', 'wandsworth', 'pimlico', 'fulham'],
  },
  {
    slug: 'putney',
    name: 'Putney',
    region: 'southwest-london',
    postcodes: ['SW15'],
    lat: 51.4613,
    lon: -0.216,
    title: 'Handyman in Putney SW15 – Repairs, Gardens & Maintenance | Fettle London',
    description: 'Handyman services in Putney, SW15: repairs, gardens, painting and plumbing. No travel charge, and a free 10-minute video quote.',
    lede: 'Over Putney Bridge from Fulham – a short hop for us, with no travel charge and the same team every visit.',
    homes:
      'Putney has roomy Edwardian and Victorian houses, riverside mansion flats and homes with proper gardens. More outside space means more fences, gates, decking and gutters to keep on top of.',
    jobs: [
      { title: 'Gutters & outside', text: 'Gutters cleared and downpipes checked before the autumn leaves land.' },
      { title: 'Fences, gates & decking', text: 'Storm-damaged panels replaced, gates rehung, decking repaired.' },
      { title: 'Jet washing', text: 'Patios, paths and steps cleaned back to the stone.' },
      { title: 'Doors & locks', text: 'Sticking doors eased, locks and handles replaced.' },
      { title: 'Plumbing', text: 'Taps, toilets, radiators and leaks – everyday plumbing, no gas.' },
      { title: 'Decorating', text: 'Walls, ceilings and woodwork painted with proper prep.' },
    ],
    local: [
      'Along the Embankment, Putney is the home of London rowing – the boathouses line the river by Putney Bridge, and it’s where the Boat Race starts each spring. Just upstream, the houses of Deodar Road back straight onto the Thames, while the streets between the Lower Richmond Road and the Upper Richmond Road are mostly Victorian and Edwardian terraces and semis, many with long back gardens.',
      'West Putney, up the hill towards Putney Heath, is the leafier side: large late-Victorian and Edwardian family houses on wide streets, plenty of them now split into flats or mansion-style conversions. Bigger houses with bigger gardens bring their own list – tall sash windows, cast-iron gutters and downpipes under the trees, garden walls, fences and gates that take a beating in winter storms.',
      'Much of Putney sits in conservation areas, including the riverside and West Putney, so check with Wandsworth Council before changing windows, doors, front walls or railings. For repairs we work like for like – a sash eased and re-corded, a fence panel matched, a gutter section replaced in kind – so the house keeps its character.',
    ],
    near: ['fulham', 'wandsworth', 'wimbledon', 'hammersmith'],
  },
  {
    slug: 'wandsworth',
    name: 'Wandsworth',
    region: 'southwest-london',
    postcodes: ['SW18'],
    lat: 51.4571,
    lon: -0.1928,
    title: 'Handyman in Wandsworth SW18 – Home Repairs & Odd Jobs | Fettle London',
    description: 'Handyman and home maintenance in Wandsworth, SW18. No travel charge from our Chelsea base, free 10-minute video quote, same faces every visit.',
    lede: 'Wandsworth is a short drive from our base in Chelsea – no travel charge, and a team that comes back to the same homes year after year.',
    homes:
      'Around the commons Wandsworth is Victorian and Edwardian family terraces; by the river, modern apartment blocks. Busy households, long to-do lists – exactly the sort of home we like to keep on top of.',
    jobs: [
      { title: 'Half-day list', text: 'Four hours working through the to-do list in one visit.' },
      { title: 'Child-proofing', text: 'Furniture fixed to walls, stair gates fitted, cupboards latched.' },
      { title: 'Flat-pack & shelving', text: 'Wardrobes, beds and desks built and fixed securely.' },
      { title: 'Bathrooms', text: 'Resealing, grout, taps and running toilets sorted.' },
      { title: 'Gardens', text: 'Fence repairs, gate fixes and tidy-ups.' },
      { title: 'Seasonal check', text: 'A look over the house each season so small things stay small.' },
    ],
    local: [
      'Wandsworth Common sets the tone for much of SW18. Off Trinity Road, the “Toast Rack” – Baskerville, Routh, Patten and Nicosia Roads and their neighbours – is a conservation area of large late-Victorian and Edwardian family houses, with red brick, bay windows, timber porches and long gardens. Beyond the Common the streets are mostly Victorian and Edwardian terraces, many already extended into the loft or out at the back, running down towards Earlsfield and Southfields.',
      'Down in Wandsworth Town it’s a different picture: the River Wandle meets the Thames, the old Ram Brewery site has been redeveloped with new homes and shops, and the riverside is lined with modern apartment blocks. Flats like these rarely need big repairs – it’s more often TVs and shelves on plasterboard walls, extractor fans, bathroom sealant, sticking doors and the small snags that outlast the builder’s defects period.',
      'In the family houses the list is a familiar one: sash windows that stick or rattle, gutters full of leaves from the Common’s trees, fences and gates that lose a panel in winter storms, and the steady stream of child-proofing, flat-pack and shelving. A half day of handyman work is from £140 and a full day from £260, with materials at cost and no travel charge from our Chelsea base. If your house is in a conservation area, check with Wandsworth Council before changing windows, doors or front walls – our repairs stay like for like.',
    ],
    near: ['putney', 'battersea', 'clapham', 'wimbledon'],
  },
  {
    slug: 'wimbledon',
    name: 'Wimbledon',
    region: 'southwest-london',
    postcodes: ['SW19', 'SW20'],
    lat: 51.4214,
    lon: -0.2064,
    title: 'Handyman in Wimbledon SW19 & SW20 – Repairs, Gardens & Maintenance | Fettle London',
    description: 'Handyman and home maintenance in Wimbledon, Raynes Park, Southfields, Earlsfield, Merton Park and Colliers Wood. No travel charge, free 10-minute video quote.',
    lede: 'Down through Southfields from our base in Chelsea, Wimbledon is a straightforward drive – no travel charge, and the same small team every visit.',
    homes:
      'Big Victorian and Edwardian houses around the Village and the Common, the Edwardian terraces of Wimbledon Park and the Southfields “Grid”, and roomy family semis out towards Raynes Park, Merton Park and Colliers Wood. Plenty of them have proper gardens – so fences, gates, gutters and patios come up as often as the jobs indoors.',
    jobs: [
      { title: 'Fences & gates', text: 'Wind-damaged panels replaced, posts reset, gates rehung so they close properly.' },
      { title: 'Gutters & outside', text: 'Gutters cleared and downpipes checked before the leaves come down.' },
      { title: 'Jet washing', text: 'Patios, paths and driveways cleaned back to the stone.' },
      { title: 'Half-day list', text: 'Four hours working through the to-do list in one visit.' },
      { title: 'Bathrooms & plumbing', text: 'Resealing, grout, taps, running toilets and radiators – no gas.' },
      { title: 'Decorating', text: 'Walls, ceilings and woodwork painted with proper prep, dust sheets down.' },
    ],
    local: [
      'Up the hill, Wimbledon Village and the roads around the Common are some of the largest period houses in south-west London – Victorian and Edwardian villas with tall sash windows, tiled paths, timber porches and big back gardens. Much of this part of Wimbledon is covered by conservation areas, as is Merton Park, the leafy Edwardian garden-suburb estate laid out by John Innes, so original features are worth looking after rather than replacing.',
      'Between Wimbledon Park and Southfields station, the Southfields “Grid” is street after street of Edwardian terraces, many already extended into the loft or out at the back. These houses tend to need the same things: sashes that stick or rattle, cracked plaster on older ceilings, tired bathroom sealant, radiators that need bleeding before winter, and fences and gates that take a beating in the wind.',
      'Big trees and big gardens mean gutters fill quickly every autumn, and patios and paths go green over the winter. Before changing anything on the front of a house – windows, doors, walls or railings – it’s worth checking with Merton Council (or Wandsworth Council, for Southfields and Earlsfield). For repairs we work like for like, so the house keeps its character.',
    ],
    near: ['wandsworth', 'putney', 'fulham', 'clapham'],
    covers: ['Wimbledon Village', 'Wimbledon Park', 'Raynes Park', 'Southfields', 'Earlsfield', 'Merton Park', 'Colliers Wood', 'and nearby Morden, New Malden and Kingston'],
  },
  {
    slug: 'clapham',
    name: 'Clapham',
    region: 'southwest-london',
    postcodes: ['SW4'],
    lat: 51.4618,
    lon: -0.1384,
    title: 'Handyman in Clapham SW4 – Repairs, Painting & Plumbing | Fettle London',
    description: 'Handyman services in Clapham, SW4: repairs, painting, plumbing and end of tenancy cleans. No travel charge and a free 10-minute video quote.',
    lede: 'Clapham is a short drive from our base, with no travel charge – book a free video call and we can usually price the job there and then.',
    homes:
      'Clapham is Victorian terraces around the Common, many converted into flats, and a lot of rented homes. That means plenty of between-tenancy work: repairs, repainting and deep cleans on a deadline.',
    jobs: [
      { title: 'End of tenancy cleans', text: 'Top-to-bottom clean with carpets included and a 48-hour re-clean guarantee.' },
      { title: 'Between-tenant touch-ups', text: 'Holes filled, scuffs painted and loose handles fixed before check-out.' },
      { title: 'Conversion-flat plumbing', text: 'Leaks, taps, toilets and appliance connections.' },
      { title: 'Painting', text: 'Whole flats or single rooms repainted quickly and tidily.' },
      { title: 'Doors & locks', text: 'Locks changed between tenants; sticking doors eased.' },
      { title: 'Shelves & mounting', text: 'Shelves, TVs, mirrors and curtain poles put up properly.' },
    ],
    local: [
      'Clapham’s oldest streets are up by the Old Town, where Georgian houses stand around The Pavement and along Clapham Common North Side, with Holy Trinity Church on the Common itself. Grafton Square, just behind, is tall mid-Victorian stucco. Head south and the mood changes: the streets either side of Abbeville Road are mostly late-Victorian and Edwardian terraces in brick, with bay windows, tiled paths and small back gardens.',
      'A good share of those terraces are now flats, and each floor has its own habits. Garden flats tend to get the damp corners, blocked gullies and swollen back doors; top floors get the draughty sashes and the stains that appear when a gutter overflows. In between, it’s usually low water pressure, tired sealant and floorboards that creak over a neighbour’s ceiling. If water is coming through from above, take photos and tell the freeholder or managing agent early – we can fix the plaster and paint, but the source has to be dealt with first.',
      'Clapham also has a lot of shared rentals, so check-out days come round often. We can do the repairs, the touch-up painting and the clean together: a half day of handyman work is from £140, and an end of tenancy clean is from £220 for a one-bed or from £280 for a two-bed, carpets included. If you own and want to change windows, doors or front railings, check first whether you’re in a conservation area, as much of the Old Town is. Most of Clapham comes under Lambeth Council, but some streets to the west of the Common are in Wandsworth.',
    ],
    near: ['battersea', 'wandsworth', 'pimlico'],
  },

  // ---------------- West ----------------
  {
    slug: 'kensington',
    name: 'Kensington',
    region: 'west-london',
    postcodes: ['W8'],
    lat: 51.5008,
    lon: -0.1925,
    core: true,
    title: 'Handyman in Kensington W8 – Repairs & Home Maintenance | Fettle London',
    description: 'Handyman and home maintenance in Kensington, W8. Minutes from our Chelsea base – no travel charge, free 10-minute video quote, same team every visit.',
    lede: 'From Kensington High Street to the garden squares, W8 is minutes from our base – no travel charge, ever.',
    homes:
      'Kensington is white stucco terraces, garden squares, mansion flats and quiet mews. These are homes with high ceilings, original features and residents who expect a tidy, discreet team.',
    jobs: [
      { title: 'High-ceiling work', text: 'Light fittings, curtain poles and pictures hung at height, safely.' },
      { title: 'Period decorating', text: 'Cornicing and woodwork prepped and painted with crisp lines.' },
      { title: 'Mansion-flat repairs', text: 'Doors, floors and plumbing, worked around porters and building hours.' },
      { title: 'Sash windows', text: 'Sashes eased, cords replaced and draughts stopped.' },
      { title: 'Seasonal maintenance', text: 'Each season’s checks so the house stays in fine fettle.' },
      { title: 'Carpets & rugs', text: 'Carpets and rugs deep cleaned and left to dry quickly.' },
    ],
    local: [
      'Kensington is one of the oldest parts of west London, and the houses show it. Just off the High Street, Kensington Square dates back to the late 17th century; a few streets west, Edwardes Square is a Regency square of brick terraces around a private garden. North of the High Street, the Phillimore Estate and the streets climbing up Campden Hill are mostly tall Victorian houses, many now divided into flats, with red-brick mansion blocks around Kensington Court and mews tucked in behind the main roads.',
      'The upkeep follows the age of the buildings. Painted stucco fronts and window sills need regular attention to keep water out, sash windows stick, rattle or lose their cords, and high lath-and-plaster ceilings crack and need careful patching before they’re painted. In the mansion blocks it’s more often taps, sealant, radiators and doors, booked around the porter and the building’s working hours.',
      'Most of Kensington sits in conservation areas, and many houses are listed, so before changing windows, doors, railings or anything else on the front, check with Kensington and Chelsea Council first. Our work stays on the repair side: sashes eased and re-corded, plaster and woodwork made good like for like, and pictures and lights hung safely at height without damaging original cornicing.',
    ],
    near: ['south-kensington', 'earls-court', 'holland-park', 'notting-hill', 'chelsea'],
  },
  {
    slug: 'south-kensington',
    name: 'South Kensington',
    region: 'west-london',
    postcodes: ['SW7'],
    lat: 51.4941,
    lon: -0.1738,
    core: true,
    title: 'Handyman in South Kensington SW7 – Repairs & Maintenance | Fettle London',
    description: 'Handyman and home maintenance in South Kensington, SW7. Next door to our Chelsea base – no travel charge and a free 10-minute video quote.',
    lede: 'South Kensington borders Chelsea, so we’re practically neighbours – no travel charge, and quick to reach when something needs doing.',
    homes:
      'SW7 is grand stucco terraces, garden squares and period conversions, plus plenty of rented and second homes. Owners often need someone they can trust to keep a property right while they’re away.',
    jobs: [
      { title: 'Keeping an eye', text: 'Regular visits and checks for homes that aren’t lived in full time.' },
      { title: 'Period repairs', text: 'Plaster, cornicing, doors and sashes made good.' },
      { title: 'Lettings work', text: 'Repairs and repainting between tenants, end of tenancy cleans.' },
      { title: 'Plumbing', text: 'Taps, toilets, radiators and sealant – everyday plumbing, no gas.' },
      { title: 'Hanging & fitting', text: 'Art, mirrors, shelves and curtains hung at the right height.' },
      { title: 'Flooring', text: 'Floorboards, thresholds and tiled floors repaired.' },
    ],
    local: [
      'South Kensington is museum country: the Natural History Museum, the Science Museum and the V&A all sit within a few minutes’ walk of the Tube. Around them are some of London’s best-known Victorian streets – the early-Victorian terraces of Thurloe Square and Pelham Crescent, the white stucco and porticoes of Onslow Square and Onslow Gardens, and the tall houses along Queen’s Gate. Off to the west, Harrington Gardens breaks the pattern with ornate red-brick houses and stepped Dutch-style gables.',
      'Most of the big houses are now flats, and that shapes the work. First-floor flats have very high ceilings and tall sash windows, so hanging a light or a heavy mirror is a proper ladder job with the right fixings for old plaster. Lower-ground flats are more prone to damp patches and blocked lightwell drains, and top floors to leaks from gutters and flat roofs. Many homes are let, so a lot of jobs are the small ones between tenancies – taps, sealant, door locks, touch-up painting.',
      'Much of the area is in conservation areas and many of the houses are listed. Before changing windows, doors, railings or a stucco front, check with Kensington and Chelsea Council – or Westminster, for some of the streets towards Hyde Park – and, in a flat, with your freeholder or managing agent too. We stick to like-for-like repairs: sashes eased and re-corded, plaster patched, woodwork made good, with the original cornicing left as it was.',
    ],
    near: ['kensington', 'chelsea', 'earls-court', 'belgravia'],
  },
  {
    slug: 'earls-court',
    name: 'Earl’s Court',
    region: 'west-london',
    postcodes: ['SW5'],
    lat: 51.492,
    lon: -0.1934,
    core: true,
    title: 'Handyman in Earl’s Court SW5 – Flat Repairs & Maintenance | Fettle London',
    description: 'Handyman services in Earl’s Court, SW5: flat repairs, plumbing, painting and end of tenancy cleans. No travel charge, free 10-minute video quote.',
    lede: 'Earl’s Court is a few minutes from our base – no travel charge, and used to the comings and goings of flats and lets.',
    homes:
      'Earl’s Court is tall Victorian terraces almost all split into flats, plus mansion blocks and garden squares. Lots of rented homes, shared hallways and small bathrooms that need regular attention.',
    jobs: [
      { title: 'Flat repairs', text: 'Doors, handles, hinges and floorboards fixed in a single visit.' },
      { title: 'Small bathrooms', text: 'Resealing, mould-resistant paint and leaking taps sorted.' },
      { title: 'End of tenancy', text: 'Deep clean plus touch-ups, with a 48-hour re-clean guarantee.' },
      { title: 'Repainting', text: 'Rooms and whole flats refreshed between tenants.' },
      { title: 'Storage', text: 'Shelves, rails and wall-fixed furniture to make small rooms work.' },
      { title: 'Appliances', text: 'Washing machines and dishwashers connected and leak-tested.' },
    ],
    local: [
      'Earl’s Court packs several kinds of Victorian street into a small patch. Earl’s Court Square has tall stucco-fronted terraces, while Nevern Square, Barkston Gardens and Bramham Gardens are the later red-brick kind, built around shared gardens. Philbeach Gardens curves round behind Warwick Road, with St Cuthbert’s church part-way along. Tucked behind Earl’s Court Road, around Kenway Road and Child’s Street, is a quieter pocket of small cottages that feels more like a village.',
      'Very few of the big houses are still one home. Most were split into flats and studios over the years, so kitchens and bathrooms often sit where there was never meant to be one – long pipe runs, boxed-in wastes and bathrooms with no window. That’s why we see so much failed sealant, slow drainage and mould on ceilings here. Partition walls are often thin plasterboard next to original lath and plaster, so it’s worth checking what’s behind the paint before hanging a shelf or a TV. A half day, from £140, usually clears several of these small jobs in one visit.',
      'Plenty of homes here are let, and shared halls and stairs take a battering with every move-in. If you rent, ask your landlord before drilling or painting; if you own a flat, check the lease for what counts as yours and what belongs to the building. Several of the squares are conservation areas, so speak to Kensington and Chelsea Council before changing windows, front doors or railings. Like-for-like repairs – easing a sash, patching plaster, repainting woodwork – are the everyday work we do.',
    ],
    near: ['kensington', 'fulham', 'chelsea', 'south-kensington'],
  },
  {
    slug: 'notting-hill',
    name: 'Notting Hill',
    region: 'west-london',
    postcodes: ['W11'],
    lat: 51.5094,
    lon: -0.1963,
    title: 'Handyman in Notting Hill W11 – Repairs & Home Maintenance | Fettle London',
    description: 'Handyman and home maintenance in Notting Hill, W11. No travel charge, free 10-minute video quote, same faces every visit.',
    lede: 'Up through Kensington to Notting Hill – no travel charge, with the same small team every time.',
    homes:
      'Notting Hill is pastel stucco terraces, villas backing onto communal gardens and plenty of converted flats. Character homes with original details – and front doors, railings and steps that are on show.',
    jobs: [
      { title: 'Front doors & steps', text: 'Doors eased and repainted, railings touched up, steps jet washed.' },
      { title: 'Period interiors', text: 'Plaster and cornicing repaired, woodwork painted.' },
      { title: 'Bathrooms', text: 'Taps, toilets, resealing and regrouting.' },
      { title: 'Shelving & joinery fixes', text: 'Alcove shelves, cupboard doors and hinges sorted.' },
      { title: 'Gardens', text: 'Fences, gates and tidy-ups in private and back gardens.' },
      { title: 'Membership', text: 'Seasonal visits so a period house never falls behind.' },
    ],
    near: ['holland-park', 'kensington'],
  },
  {
    slug: 'holland-park',
    name: 'Holland Park',
    region: 'west-london',
    postcodes: ['W14'],
    lat: 51.5025,
    lon: -0.205,
    title: 'Handyman in Holland Park W14 – Home Repairs & Maintenance | Fettle London',
    description: 'Handyman and home maintenance in Holland Park, W14. No travel charge from our Chelsea base, free 10-minute video quote, a tidy, discreet team.',
    lede: 'Holland Park is a short drive from our base – no travel charge, and a team that treats a large period house with care.',
    homes:
      'Holland Park is big Victorian villas and semi-detached houses, many on several floors, alongside mansion flats to the west. Larger houses mean more doors, windows, radiators and gutters to keep working.',
    jobs: [
      { title: 'Whole-house lists', text: 'A full day working through every floor’s to-do list.' },
      { title: 'Radiators', text: 'Bled, balanced and valves replaced so every room warms up.' },
      { title: 'Gutters', text: 'Cleared and checked each autumn.' },
      { title: 'Decorating', text: 'Staircases, hallways and high-ceilinged rooms painted properly.' },
      { title: 'Doors & windows', text: 'Sticking doors, loose hinges and draughty windows sorted.' },
      { title: 'Membership', text: 'A visit every season, or every month for bigger homes.' },
    ],
    near: ['notting-hill', 'kensington', 'hammersmith'],
  },
  {
    slug: 'hammersmith',
    name: 'Hammersmith',
    region: 'west-london',
    postcodes: ['W6'],
    lat: 51.4927,
    lon: -0.224,
    title: 'Handyman in Hammersmith W6 – Repairs, Painting & Plumbing | Fettle London',
    description: 'Handyman services in Hammersmith, W6: repairs, painting, plumbing and gardens. No travel charge, free 10-minute video quote, same team every visit.',
    lede: 'Along the Fulham Palace Road from our base – Hammersmith is a short drive, with no travel charge.',
    homes:
      'Hammersmith is Victorian and Edwardian terraces, riverside houses and newer flats near the Broadway. Family homes with gardens sit next to flats that need quick, tidy repairs.',
    jobs: [
      { title: 'Odd jobs', text: 'Shelves, poles, blinds, handles and flat-pack in one visit.' },
      { title: 'Plumbing', text: 'Leaks, taps, toilets and appliances – no gas.' },
      { title: 'Gardens & fences', text: 'Panels, posts and gates fixed; patios jet washed.' },
      { title: 'Painting', text: 'Rooms, hallways and woodwork refreshed.' },
      { title: 'Floors', text: 'Boards, skirting and tiles repaired.' },
      { title: 'Carpet cleaning', text: 'From £45 a room, often booked with other jobs.' },
    ],
    near: ['fulham', 'holland-park', 'putney'],
  },

  // ---------------- Central ----------------
  {
    slug: 'pimlico',
    name: 'Pimlico',
    region: 'central-london',
    postcodes: ['SW1V'],
    lat: 51.4893,
    lon: -0.1334,
    title: 'Handyman in Pimlico SW1V – Flat Repairs & Maintenance | Fettle London',
    description: 'Handyman and home maintenance in Pimlico, SW1V. No travel charge from our Chelsea base, free 10-minute video quote, careful work in period flats.',
    lede: 'Along the river from Chelsea, Pimlico is a short drive away, with no travel charge.',
    homes:
      'Pimlico is long cream stucco terraces, almost all converted into flats, in a conservation area. Shared entrances, steep stairs and period interiors call for a careful, tidy team.',
    jobs: [
      { title: 'Period flat repairs', text: 'Plaster, cornicing, doors and floorboards made good.' },
      { title: 'Sash windows', text: 'Sashes eased, cords replaced, draughts stopped.' },
      { title: 'Plumbing', text: 'Taps, toilets, radiators and sealant – no gas.' },
      { title: 'Painting', text: 'Rooms and whole flats repainted between tenants.' },
      { title: 'End of tenancy', text: 'Deep clean, carpets and touch-ups in one booking.' },
      { title: 'Hanging & fitting', text: 'Mirrors, art, shelves and curtains hung straight.' },
    ],
    near: ['belgravia', 'westminster', 'chelsea', 'battersea'],
  },
  {
    slug: 'belgravia',
    name: 'Belgravia',
    region: 'central-london',
    postcodes: ['SW1X', 'SW1W'],
    lat: 51.4975,
    lon: -0.154,
    title: 'Handyman in Belgravia SW1X & SW1W – Home Maintenance | Fettle London',
    description: 'Discreet handyman and home maintenance in Belgravia, SW1X and SW1W. Next door to Chelsea – no travel charge, free 10-minute video quote.',
    lede: 'Belgravia is next door to Chelsea – quick for us to reach, and never a travel charge.',
    homes:
      'Belgravia is grand white stucco terraces, garden squares and mews houses, many of them listed. Homes here expect a discreet team, dust sheets down, shoes off and everything left exactly as it was – only working.',
    jobs: [
      { title: 'Discreet repairs', text: 'Small fixes done quietly, often while you’re out.' },
      { title: 'Period finishes', text: 'Plaster, cornicing and woodwork made good to match.' },
      { title: 'Mews houses', text: 'Doors, garages, gutters and small outside jobs.' },
      { title: 'Art & mirrors', text: 'Heavy pieces hung safely and level.' },
      { title: 'Keeping an eye', text: 'Regular checks for homes that are often empty.' },
      { title: 'Membership', text: 'Planned visits through the year, booked around you.' },
    ],
    near: ['chelsea', 'pimlico', 'south-kensington', 'westminster'],
  },
  {
    slug: 'westminster',
    name: 'Westminster',
    region: 'central-london',
    postcodes: ['SW1P', 'SW1E', 'SW1H', 'SW1A'],
    lat: 51.4995,
    lon: -0.134,
    title: 'Handyman in Westminster SW1 – Flat Repairs & Maintenance | Fettle London',
    description: 'Handyman services in Westminster, SW1: flat repairs, plumbing, painting and maintenance. No travel charge, nothing added on top, free 10-minute video quote.',
    lede: 'Westminster is a short drive from our base – no travel charge and no Congestion Charge passed on – and we’re used to working around porters, lifts and building hours.',
    homes:
      'Residential Westminster is mansion blocks, period flats and a few hidden-away houses in conservation squares. Most jobs are in flats, where tidy work and respect for neighbours matter as much as the fix.',
    jobs: [
      { title: 'Mansion-block repairs', text: 'Doors, floors and fittings, booked around building rules.' },
      { title: 'Plumbing', text: 'Leaks, taps, toilets and radiators – no gas.' },
      { title: 'Painting', text: 'Walls, ceilings and woodwork refreshed with minimal disruption.' },
      { title: 'Pied-à-terre care', text: 'Regular checks and small fixes while you’re away.' },
      { title: 'Shelves & mounting', text: 'TVs, shelves, mirrors and curtains fitted.' },
      { title: 'End of tenancy', text: 'Deep clean and touch-ups so flats are ready to let.' },
    ],
    near: ['pimlico', 'belgravia'],
  },
];

// Every region and neighbourhood, main patch first, then the "More areas" (areas-more.ts).
export const REGIONS: Region[] = [...MAIN_REGIONS, ...MORE_REGIONS];
export const HOODS: Hood[] = [...MAIN_HOODS, ...MORE_HOODS];
export const isMoreRegion = (slug: string) => MORE_REGIONS.some((r) => r.slug === slug);

export const regionOf = (h: Hood) => REGIONS.find((r) => r.slug === h.region)!;
export const hoodsIn = (r: Region) => HOODS.filter((h) => h.region === r.slug);
export const hoodUrl = (h: Hood) => `/areas/${h.region}/${h.slug}`;
export const hoodBySlug = (slug: string) => HOODS.find((h) => h.slug === slug);

export function hoodTravel(h: Hood) {
  const miles = milesFromBase(h.lat, h.lon);
  const band = travelBand(miles);
  return { miles: Math.round(miles * 10) / 10, fee: band.fee, halfDayOnly: band.halfDayOnly };
}

// Postcode checker → area page. Accepts a full postcode or an outward code ("SW10", "SW1X 7AA").
export function hoodForPostcode(postcodeOrArea: string): Hood | undefined {
  const raw = postcodeOrArea.trim().toUpperCase();
  const compact = raw.replace(/[^A-Z0-9]/g, '');
  // "SW10 9UH" / "SW109UH" → "SW10"; "SW10" stays as it is.
  const outward = raw.includes(' ') ? raw.split(/\s+/)[0].replace(/[^A-Z0-9]/g, '') : compact.length > 4 ? compact.slice(0, -3) : compact;
  return HOODS.find((h) => h.postcodes.includes(outward));
}

// Footer "Main areas" column (every page).
export const FOOTER_AREAS: { label: string; href: string }[] = [
  ...['chelsea', 'fulham', 'kensington', 'battersea', 'notting-hill'].map((slug) => {
    const h = hoodBySlug(slug)!;
    return { label: h.name, href: hoodUrl(h) };
  }),
  { label: 'All areas', href: '/areas' },
];

// Footer "More areas" column: the wider regions, plus Wimbledon.
export const FOOTER_MORE: { label: string; href: string }[] = [
  ...MORE_REGIONS.map((r) => ({ label: r.name, href: `/areas/${r.slug}` })),
  { label: 'Wimbledon', href: hoodUrl(hoodBySlug('wimbledon')!) },
];
