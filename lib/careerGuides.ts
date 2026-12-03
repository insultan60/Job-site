export type CareerGuideSection = {
  heading: string;
  body: string[];
  bullets?: string[];
};

export type CareerGuide = {
  slug: string;
  title: string;
  summary: string;
  keywords: string[];
  readingTime: string;
  intro: string;
  sections: CareerGuideSection[];
};

/* These guides are career information, not job listings. They use official
   New York sources as research and deliberately avoid claims about vacancies,
   salary, hiring volume, or requirements that vary by employer. */
export const careerGuides: CareerGuide[] = [
  {
    slug: "project-engineer-careers-new-york-city",
    title: "Project Engineer Careers in New York City",
    summary:
      "What project engineers do on New York City infrastructure work, how the role differs across employers, and what to check before applying.",
    keywords: [
      "project engineer jobs new york city",
      "project engineer job opening new york city",
      "project engineer new york",
      "project engineer careers nyc",
    ],
    readingTime: "5 min read",
    intro:
      "Project Engineer is a broad title in New York City. The day-to-day work can range from design coordination and utility conflicts to construction support and capital-project administration. This guide explains the work itself; it does not represent a list of current openings.",
    sections: [
      {
        heading: "The work is tied to the project type",
        body: [
          "On public infrastructure projects, the work may involve roadways, water mains, sewers, drainage, or utility coordination. New York City’s Department of Design and Construction describes project-engineering work across these kinds of capital projects, alongside coordination with city agencies, consultants, and private utilities.",
          "The same title can mean something different at a consultant, contractor, owner, or public agency. Read the project description before using the title alone to judge whether a role is design-led, construction-led, or primarily programme and contract coordination.",
        ],
      },
      {
        heading: "Common responsibilities",
        body: [
          "Responsibilities often sit between technical delivery and project coordination. Depending on the employer, this can include reviewing plans and specifications, tracking scope and schedules, resolving design questions, coordinating utility or stakeholder issues, and preparing project documentation.",
          "A useful way to assess a position is to ask what the person will own: a defined design package, a construction phase, a programme schedule, or coordination across several parties. That answer is more meaningful than the title by itself.",
        ],
        bullets: [
          "Project phase: planning, design, construction, or closeout",
          "Technical discipline: transportation, water, sewer, buildings, or utilities",
          "Primary deliverables: drawings, estimates, schedules, reports, or field coordination",
          "Working relationship with licensed engineers, contractors, consultants, and public agencies",
        ],
      },
      {
        heading: "Licensure depends on the responsibility",
        body: [
          "A Project Engineer title does not by itself tell you whether a Professional Engineer licence is required. In New York, using the title Professional Engineer or providing professional engineering services requires state licensure, while individual employers set the requirements for their own roles.",
          "When a role involves signing, sealing, or taking responsible charge of engineering work, ask specifically about the New York licence requirement. For coordination or work performed under appropriate supervision, an employer may set a different expectation.",
        ],
      },
      {
        heading: "Questions worth asking before applying",
        body: [
          "The strongest applications are tailored to the type of project rather than only the job title. Identify the relevant project experience, tools, standards, and coordination work you can demonstrate.",
        ],
        bullets: [
          "What infrastructure system or project type will I work on?",
          "Is the role based in design, construction, programme management, or utility coordination?",
          "Which technical standards, software, or scheduling tools are central to the work?",
          "Is New York PE licensure required now, preferred, or not relevant to this position?",
        ],
      },
    ],
  },
  {
    slug: "engineering-manager-careers-new-york",
    title: "Engineering Manager Careers in New York",
    summary:
      "A practical guide to engineering management work in New York, from technical oversight and team leadership to the licence and project context behind senior roles.",
    keywords: [
      "engineering manager jobs in new york",
      "engineering manager jobs new york city",
      "engineering manager jobs near me",
      "engineering management careers new york",
    ],
    readingTime: "5 min read",
    intro:
      "Engineering management roles vary widely across New York. A manager may lead a discipline team, oversee consultant deliverables, manage a capital programme, or combine technical review with people leadership. The useful starting point is the work and authority attached to the role, not the title alone.",
    sections: [
      {
        heading: "Management roles combine technical and people responsibility",
        body: [
          "Senior engineering roles commonly require more than assigning work. They can include reviewing technical deliverables, coordinating schedules and budgets, resolving issues across agencies or consultants, and helping teams make defensible engineering decisions.",
          "The balance differs by employer. A design-firm manager may spend more time on client delivery and technical quality, while a public-infrastructure manager may spend more time on programme coordination, procurement, construction support, and stakeholder communication.",
        ],
      },
      {
        heading: "New York infrastructure adds project context",
        body: [
          "New York’s transportation programme covers highway, bridge, rail, port, airport, and transit infrastructure. That range creates management work across multiple disciplines and delivery stages, but it also means that a candidate’s project history matters as much as a general management title.",
          "For a senior role, make the link clear between your experience and the work described: for example, bridge delivery, traffic operations, water systems, consultant oversight, construction administration, or multidisciplinary programme management.",
        ],
      },
      {
        heading: "Licensure should be read carefully",
        body: [
          "Some senior engineering positions require or prefer a New York Professional Engineer licence, especially where the role includes professional engineering responsibility. New York State regulates the use of the Professional Engineer title and the provision of professional engineering services.",
          "Do not assume every engineering manager position has the same licence requirement. Check the individual description for whether the work requires a PE, recognises an EIT path, or focuses on programme and operational management.",
        ],
      },
      {
        heading: "How to assess fit",
        body: [
          "A good senior-role application shows both the technical setting and the leadership result. Describe the type of work you led, the people or external partners you coordinated, and the decisions for which you were accountable without overstating your authority.",
        ],
        bullets: [
          "Discipline and project type you have led",
          "Team, consultant, contractor, or agency coordination experience",
          "Responsibility for technical review, scope, schedule, budget, or delivery",
          "New York licensure status only where it is relevant to the role",
        ],
      },
    ],
  },
  {
    slug: "infrastructure-engineering-careers-new-york",
    title: "Infrastructure Engineering Careers in New York",
    summary:
      "An overview of the highway, bridge, water, transit, and public-infrastructure settings that shape engineering careers across New York.",
    keywords: [
      "infrastructure jobs new york",
      "highway engineer jobs",
      "highway engineer job",
      "hydraulic engineer jobs",
      "bridge infrastructure job opportunities",
    ],
    readingTime: "6 min read",
    intro:
      "Infrastructure engineering in New York spans more than one type of project or employer. State and city programmes include transportation, bridges, transit, water, sewer, and public works. The role that fits best depends on the system you want to work on and whether you prefer design, construction, inspection, or programme delivery.",
    sections: [
      {
        heading: "Infrastructure work covers several systems",
        body: [
          "New York State’s transportation capital programme includes highway, bridge, rail, port, airport, and transit infrastructure. City infrastructure work can also involve roadways, water mains, sewers, drainage, and utility coordination.",
          "That range means an infrastructure career can develop in several directions. A bridge engineer, highway engineer, hydraulic engineer, traffic engineer, and construction engineer may all work on public projects while using different technical tools and standards.",
        ],
      },
      {
        heading: "Choose the engineering setting, not only the title",
        body: [
          "Highway and traffic work may centre on roadway geometry, safety, operations, or transportation planning. Bridge work may focus on structural analysis, rehabilitation, inspection, or construction support. Water and hydraulic work can involve drainage, stormwater, water distribution, wastewater, or flood-resilience systems.",
          "Before applying, identify the system and project stage in the description. This helps you present relevant experience rather than relying on a broad infrastructure label.",
        ],
      },
      {
        heading: "Standards and delivery experience matter",
        body: [
          "Public-infrastructure roles often refer to the standards and processes used by the owner or agency. Depending on the work, that may include transportation, water, construction, safety, environmental, or procurement requirements.",
          "You do not need to claim every standard listed in a role. Match your experience honestly: name the systems, deliverables, software, field exposure, and coordination responsibilities you have actually handled.",
        ],
      },
      {
        heading: "Use a focused job search",
        body: [
          "Infrastructure roles are easier to compare when you filter by discipline and location together. For example, search separately for bridge, highway, traffic, water, or construction work, then assess whether the role is design, field, inspection, or management focused.",
        ],
        bullets: [
          "Project system: bridge, highway, transit, water, sewer, or drainage",
          "Role focus: design, construction, inspection, operations, or programme delivery",
          "Location and any travel, site, or field-work requirement",
          "Licence, certification, software, or owner-standard requirements stated by the employer",
        ],
      },
    ],
  },
];

export function getCareerGuide(slug: string) {
  return careerGuides.find((guide) => guide.slug === slug);
}
