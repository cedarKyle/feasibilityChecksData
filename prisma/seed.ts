import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const SEED_CHECKS = [
  {
    task: 'Zoning Analysis',
    description:
      'Determine existing zoning requirements (setbacks, height, impervious, FAR, building coverage, etc.) and any asks in a rezoning case.',
    influences: '',
    notes:
      "Design based on Owner's direction (work at risk, assuming rezoning is granted, or work based on existing as-of-rights zoning).",
    responsibleParty: 'Owner',
    regionTags: 'All',
  },
  {
    task: 'Environmental Study',
    description:
      'Required on sites with possible contamination issues, etc.',
    influences: '',
    notes: 'Owner Provided.',
    responsibleParty: 'Owner',
    regionTags: 'All',
  },
  {
    task: 'Geotech',
    description:
      'Determine boring locations throughout site to get representative samples of different soils.',
    influences: 'Can impact buildability, foundations, etc.',
    notes:
      'Owner Provided. On sites with possible underground water or cave formations, this should be done early. Maps/civil can note where this is common.',
    responsibleParty: 'Owner',
    regionTags: 'All',
  },
  {
    task: 'Drainage / Flood Plains',
    description:
      'Review Flood Plain locations and Critical Water Quality Zones. Determine general size and location of required detention ponds if applicable. Determine watershed requirements and how that may impact impervious coverage, irrigation fields required, etc.',
    influences: '',
    notes:
      'Civil Provided. Determine Watershed on report, Locate flood plains and consult FEMA Maps to confirm.',
    responsibleParty: 'Civil',
    regionTags: 'All',
  },
  {
    task: 'Trees',
    description:
      'Determine tree locations and half critical root zones, and any special species (like Post Oak) that have unique requirements. Review Austin Tree Ordinance and mitigation requirements for projects with an SDP.',
    influences: '',
    notes:
      'Owner Provided Tree Survey. Not required on SF-3, but owner responsible for arborist or other to locate any trees with root zones on site.',
    responsibleParty: 'Owner',
    regionTags: 'All',
  },
  {
    task: 'Tree Health',
    description: 'Determine health of trees with an Arborist.',
    influences: '',
    notes:
      'Owner Provided Tree Health Survey. Not required on SF-3, but owner responsible for noting any dead trees.',
    responsibleParty: 'Owner',
    regionTags: 'All',
  },
  {
    task: 'Trash',
    description:
      'Determine serviceability of project through local municipality or private trash with dumpsters.',
    influences: 'Locations/Size on site plan (private trash or dumpsters)',
    notes:
      'Owner to reach out to Municipality. If land plan looks like municipal trash may be difficult, provide alternates with dumpster locations.',
    responsibleParty: 'Owner',
    regionTags: 'All',
  },
  {
    task: 'Easements',
    description:
      'Determine all easements on property, including drainage, electrical, gas/petroleum, etc., as all have their own sets of requirements.',
    influences: '',
    notes:
      'Some easements, such as electrical power lines and petroleum easements, have 3-D components and construction rating impacts that should be noted.',
    responsibleParty: 'Owner',
    regionTags: 'All',
  },
  {
    task: 'Parking',
    description:
      'Determine code required parking, if it exists. Add market rate assumptions as determined by Owner.',
    influences: 'Yield and plan',
    notes: 'Owner Provided market rate and guest parking needs.',
    responsibleParty: 'Owner',
    regionTags: 'All',
  },
  {
    task: 'Loading',
    description: 'Determine code required loading.',
    influences: 'Yield and plan',
    notes:
      'Architecture Provided. Show recommended loading zone and make sure the site can handle truck maneuvering if required. Variances can be granted for truck circulation on street, but not always.',
    responsibleParty: 'Architecture',
    regionTags: 'All',
  },
  {
    task: 'ROW Adjustments',
    description:
      'Use city transportation code to determine if ROW might be requested.',
    influences: 'Developable Site Area',
    notes: 'Civil Provided.',
    responsibleParty: 'Civil',
    regionTags: 'All',
  },
  {
    task: 'Seller Agreements or Deed Restrictions',
    description:
      'Determine if the seller has any agreements built into the contract that would impede or modify any future construction on site or if Deed Restrictions exist.',
    influences: 'Varies',
    notes: 'Owner Provided.',
    responsibleParty: 'Owner',
    regionTags: 'All',
  },
  {
    task: 'Topography',
    description:
      'High sloping sites can impact vehicular access, drainage, and cost of foundations, as well as underground utilities (ie: underground waste water, etc., excessively deep to account for site slope).',
    influences: 'Varies',
    notes:
      'Owner Provided topography survey. Civil engineer can determine any areas that may not be buildable due to high slopes.',
    responsibleParty: 'Owner',
    regionTags: 'All',
  },
  {
    task: 'Site Access',
    description:
      'Determine if site would likely be allowed to have a single or multiple curb cuts. Locate access point at minimum distance from nearest intersections by transportation code.',
    influences: 'Locations/Size on site plan',
    notes:
      'Note transportation code requirements and show min. distance.',
    responsibleParty: 'Civil',
    regionTags: 'All',
  },
  {
    task: 'FD Access',
    description:
      'Determine if site would require FD access. Show hammer head or other methods for truck to get in and out of site. Show hose distance from furthest point of truck to furthest point of construction to confirm that concept will be approved by FD.',
    influences: 'Unit layout and road layout will change based on FD access',
    notes:
      'Architecture and Civil provided. Note FD access area, highlight any Fire Lanes, and show hose pull.',
    responsibleParty: 'Architecture',
    regionTags: 'All',
  },
  {
    task: 'Subchapter E - Commercial Design Standards',
    description:
      'Review to see if the project falls under these standards during Zoning Analysis.',
    influences: '',
    notes: '',
    responsibleParty: 'Architecture',
    regionTags: 'Austin Only',
  },
  {
    task: 'Subchapter E - Internal Circulation and 90 Degree Parking',
    description:
      'Determine if site is over 5 acres, on certain roadways and will require Subchapter E internal circulation. This will impact project by adding sidewalks. Also, projects of this scale can fall into having 90 degree parking only, no one way roads, which can impact parking.',
    influences: '',
    notes:
      'Show internal circulation and 90 degree parking based on Subchapter E if required. Subchapter E should be flagged regardless as it has the power to impact a great deal of the site. Other impacts begin at 3 acres.',
    responsibleParty: 'Architecture',
    regionTags: 'Austin Only',
  },
  {
    task: 'Subchapter F - McMansion',
    description:
      'Determine if these rules are applicable and show. It is not applicable to SF-3 2 and 3 unit projects, except for the definition of Gross Floor Area.',
    influences: '',
    notes: 'Show rules and restrictions.',
    responsibleParty: 'Architecture',
    regionTags: 'Austin Only',
  },
  {
    task: 'Neighborhood Plans',
    description:
      'Determine if these rules are applicable and show.',
    influences: '',
    notes: 'Show rules and restrictions.',
    responsibleParty: 'Architecture',
    regionTags: 'Austin Only',
  },
];

async function main() {
  // Create a default project
  const project = await prisma.project.upsert({
    where: { id: 'default-project' },
    update: {},
    create: {
      id: 'default-project',
      name: 'Sample Project',
      address: '123 Main St, Austin, TX',
      acreage: 5.0,
    },
  });

  // Seed checks
  for (let i = 0; i < SEED_CHECKS.length; i++) {
    const check = SEED_CHECKS[i];
    await prisma.check.upsert({
      where: { id: `seed-check-${i + 1}` },
      update: {},
      create: {
        id: `seed-check-${i + 1}`,
        ...check,
        sortOrder: i,
        projectId: project.id,
      },
    });
  }

  console.log(`Seeded ${SEED_CHECKS.length} checks for project "${project.name}"`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
