export type StateGuide = {
  summary: string;
  sections: Array<{
    title: string;
    body: string;
  }>;
};

/* Editorial state content. A missing guide is intentional: do not substitute
   generic copy for a researched state resource. */
export const stateGuides: Record<string, StateGuide> = {
  alaska: {
    summary: "Alaska transportation work spans roads, aviation, ferries, ports and public facilities across a large and varied geography.",
    sections: [
      { title: "Multimodal systems", body: "Alaska's transportation agency manages aviation, the Alaska Marine Highway System, highways, harbors, transit and statewide planning programs." },
      { title: "Project delivery", body: "Transportation planning and delivery includes community programs, safety, resiliency, rural ports, docks and bridge investment." },
    ],
  },
  alabama: {
    summary:
      "Alabama's transportation department lists traffic engineering, preliminary engineering and final design among its Design Bureau functions.",
    sections: [
      {
        title: "Transportation engineering",
        body: "Alabama's Design Bureau includes traffic engineering, preliminary engineering and final design divisions.",
      },
      {
        title: "Professional engineering licensure",
        body: "Alabama's engineering board provides the Professional Engineer application process and states that engineering firms must employ a currently licensed Alabama PE.",
      },
    ],
  },
  /* Sources: azdot.gov (Five-Year Transportation Facilities Construction Program,
     AZ UTRACS), btr.az.gov (Arizona State Board of Technical Registration). */
  arizona: {
    summary:
      "Arizona transportation engineering is centered on the Arizona Department of Transportation (ADOT), which delivers highway, bridge and aviation projects under its rolling Five-Year Transportation Facilities Construction Program alongside regional and municipal agencies.",
    sections: [
      {
        title: "Five-year construction program",
        body: "Directed by the State Transportation Board, ADOT updates a Five-Year Transportation Facilities Construction Program covering pavement and bridge preservation, safety improvements and major highway corridors including I-10, I-17, US 93 and SR 260.",
      },
      {
        title: "Consultant delivery",
        body: "ADOT relies on both in-house engineers and private consulting firms to handle design, construction management and inspection, with consultant firms registering through AZ UTRACS.",
      },
      {
        title: "Professional engineering licensure",
        body: "The Arizona State Board of Technical Registration (AZBTR) licenses Professional Engineers and regulates engineering firms in the state. Licensure requires NCEES FE and PE exams, approved experience and an active Arizona PE license to seal plans.",
      },
      {
        title: "Career context",
        body: "ADOT hires state staff through its own career portal, while private engineering firms and contractors hire across Phoenix, Tucson and statewide corridors. Any current Arizona openings on JobFolder are listed above.",
      },
    ],
  },
  /* Search Console (Sep–Dec 2026): "engineering jobs california",
     "engineering recruitment in california", "engineering jobs in
     california", "ca engineering jobs". Sources: dot.ca.gov and
     build.ca.gov (SB 1), bpelsg.ca.gov civil licensure pages. */
  california: {
    summary:
      "California engineering work is shaped by Caltrans, which manages more than 50,000 miles of highway and freeway lanes through 12 districts, by the transportation funding of Senate Bill 1, and by city, county, water and transit agencies across the state.",
    sections: [
      {
        title: "Transportation systems",
        body: "Caltrans manages more than 50,000 miles of highway and freeway lanes, supports intercity rail and works with local agencies. Its work is organized into 12 districts, so design, construction and inspection programs are delivered regionally, from the North Coast to San Diego.",
      },
      {
        title: "SB 1 funding",
        body: "The Road Repair and Accountability Act of 2017, Senate Bill 1, adds roughly $5 billion a year for transportation, shared between the state highway system and local streets and roads. It funds road and bridge repair, culverts, traffic systems, transit and active transportation, and keeps a steady pipeline of public-agency and consultant engineering work.",
      },
      {
        title: "Professional engineering licensure",
        body: "California's engineering board identifies Civil, Electrical and Mechanical Engineering as practice-act branches of PE licensure. Civil engineering applicants, including engineers already licensed in another state, must also pass two California-specific exams, Civil Seismic Principles and Civil Engineering Surveying, in addition to the NCEES exams.",
      },
      {
        title: "Engineering recruitment in California",
        body: "JobFolder recruits for engineering firms hiring in California, with a focus on civil, transportation and infrastructure roles. A network of specialist recruiters works each search, and every candidate is screened before a shortlist reaches the client. Current California openings, such as civil project engineers and traffic engineers, are listed at the top of this page.",
      },
    ],
  },
  /* Search Console (Sep–Dec 2026): "infrastructure jobs", "bridge
     infrastructure job opportunities", "bridge infrastructure jobs for union
     labor". Sources: codot.gov Bridge and Tunnel Enterprise, Staff Bridge and
     Civil Rights payroll-compliance pages. */
  colorado: {
    summary: "Colorado bridge and infrastructure work is planned and funded largely through the Colorado Department of Transportation (CDOT): highway and bridge programs, the Statewide Bridge and Tunnel Enterprise, transit and rail grants, and aviation.",
    sections: [
      { title: "Bridge and tunnel funding", body: "The Statewide Bridge and Tunnel Enterprise is a government-owned business within CDOT that finances the repair, reconstruction and replacement of bridges in poor condition. It began as the Colorado Bridge Enterprise under the 2009 FASTER legislation, and Senate Bill 21-260 expanded it to cover tunnels. The Colorado Transportation Commission serves as its board." },
      { title: "Bridge engineering work", body: "CDOT's Staff Bridge program covers bridge and structure design, load ratings and overloads, construction support and fabrication inspection, bridge and structure inspection, and asset management. Inspections are carried out by state employees and consultant personnel, and CDOT contracts consultants to inspect off-system bridges, those not on the state highway system, region by region." },
      { title: "Union and craft labor", body: "Bridge construction crews are hired by the contractors who win each project. Davis-Bacon prevailing wages apply to federal-aid highway contracts, with the wage determination attached to the contract, and Colorado's Senate Bill 19-196 extended certified payroll reporting so CDOT applies it to its construction contracts regardless of funding source. Union craft positions are filled through the contractors and trade unions themselves." },
      { title: "Statewide programs", body: "State transportation planning also includes transit and rail grants, aeronautics, environmental programs, express lanes and active transportation." },
      { title: "Career context", body: "JobFolder lists professional roles such as engineering, inspection and project management rather than craft positions. Any current Colorado openings appear on this page when they are available." },
    ],
  },
  /* Search Console (Sep–Dec 2026): "infrastructure jobs" (10 impressions),
     "engineering jobs connecticut", "connecticut engineering jobs". Sources:
     CTDOT press releases "CTDOT Unveils Capital Plan" (2026) and "CTDOT
     Publishes $16 Billion Five Year Capital Plan" (2025), CTDOT Transportation
     Infrastructure Capital Plan pages, and CTDOT's engineering career brochure. */
  connecticut: {
    summary:
      "Connecticut infrastructure work is set out in the Connecticut Department of Transportation's (CTDOT) five-year capital plan, which covers bridges, highways, rail and coastal resilience across the state.",
    sections: [
      {
        title: "Five-year capital plan",
        body: "CTDOT publishes a five-year Transportation Infrastructure Capital Plan. Its 2025 edition was about $16 billion, and the 2026 plan covers federal fiscal years 2026 to 2030. The plan lists projects statewide and is updated regularly.",
      },
      {
        title: "Infrastructure work",
        body: "Much of the work centers on bridge rehabilitation and replacement, interchange reconstruction, coastal movable bridges, drainage and shoreline resilience.",
      },
      {
        title: "Entry-level engineering roles",
        body: "CTDOT's main entry-level route is the Transportation Engineer Trainee position, which requires a college degree, with engineering or construction management degrees the focus. Transportation Engineer 1 and 2 and supervising engineer roles are also posted. CTDOT's careers brochure lists deferred compensation, internal career mobility and tuition reimbursement.",
      },
      {
        title: "Finding Connecticut infrastructure roles",
        body: "CTDOT positions are posted and applied for through the State of Connecticut's online employment system. JobFolder lists professional engineering and infrastructure roles open in Connecticut; they appear at the top of this page when available.",
      },
      {
        title: "Professional engineering licensure",
        body: "Client-facing design roles commonly require a Connecticut PE license or a practical route to licensure through comity.",
      },
    ],
  },
  delaware: {
    summary: "Delaware's transportation system brings together roads, bridges, public transit, freight, aviation, rail and active transportation.",
    sections: [
      { title: "Transportation delivery", body: "Delaware's transportation department designs, constructs and maintains roads and bridges, administers highway operations and operates the statewide public-transit network." },
      { title: "Multimodal planning", body: "State planning supports walking, biking, driving, rail, buses, freight and aviation across Delaware." },
    ],
  },
  florida: {
    summary:
      "Florida infrastructure engineering spans highways, bridges, aviation, rail, seaports, transit, spaceports, and bicycle and pedestrian facilities.",
    sections: [
      {
        title: "Infrastructure delivery",
        body: "Florida's transportation department uses consulting engineers for design engineering, construction engineering and inspection services on transportation projects.",
      },
      {
        title: "FDOT career context",
        body: "FDOT's Professional Engineer Training Program gives graduate engineers practical transportation experience toward professional licensure. FDOT and consulting roles have separate application processes, so a JobFolder role should be evaluated on its own employer and project details.",
      },
    ],
  },
  /* Search Console (Sep–Dec 2026): "dc department of transportation jobs",
     "infrastructure jobs", "transportation engineering jobs", "transportation
     engineer jobs", "urban mobility jobs". Sources: ddot.dc.gov (moveDC,
     Vision Zero, bus priority pages) and dchr.dc.gov. */
  "washington-dc": {
    summary: "The DC Department of Transportation (DDOT) plans and runs transportation across the District, guided by the moveDC 2021 long-range plan and a Vision Zero program to end traffic deaths and serious injuries.",
    sections: [
      { title: "Long-range planning", body: "moveDC 2021 is the District's long-range transportation plan. It sets the goals, policies and metrics DDOT uses to invest in transportation facilities and programs. DDOT's homepage also links a 2026–2030 Vision Zero safety plan." },
      { title: "Vision Zero", body: "DDOT's Vision Zero program aims to reach zero traffic fatalities and serious injuries on the District's transportation system, through data, education, enforcement and engineering." },
      { title: "Urban mobility and bus priority", body: "DDOT is working to improve bus travel speeds and reliability across the District through bus priority projects. The Clear Lanes Program is a joint initiative between Metro and DDOT to improve bus travel times and bus stop safety." },
      { title: "Finding DC transportation roles", body: "DDOT's homepage does not link to a careers page. DC government hiring is handled through the District's Department of Human Resources (dchr.dc.gov). JobFolder lists professional engineering and transportation roles open in Washington, DC; they appear at the top of this page when available." },
    ],
  },
  georgia: {
    summary:
      "Georgia's transportation work includes state and federal roadways, roads and bridges, rail, transit, aviation and active transportation programs.",
    sections: [
      {
        title: "Engineering disciplines",
        body: "Georgia's transportation engineering organization includes roadway design, bridge design and maintenance, environmental services, right of way and design policy support.",
      },
      {
        title: "Multimodal programs",
        body: "The state's transportation department supports planning and financial programs for rail, transit, general aviation, bicycle and pedestrian transportation.",
      },
    ],
  },
  hawaii: {
    summary: "Hawaii transportation programs bring together highways, airports, harbors and public transit across the islands.",
    sections: [
      { title: "Multimodal delivery", body: "Hawaii's transportation department administers statewide multimodal programs and federal transit assistance for Neighbor Island bus agencies and related organizations." },
      { title: "Public transportation", body: "State transit work includes support for rural transportation assistance, bus agencies, planning organizations and paratransit programs." },
    ],
  },
  idaho: {
    summary: "Idaho transportation work is organized through statewide programs and six regional transportation districts.",
    sections: [
      { title: "Regional delivery", body: "Idaho's transportation department delivers development, construction and maintenance guidance through regional offices across the state." },
      { title: "Public transportation", body: "The state's public transportation office provides grants and technical assistance to local transit programs." },
    ],
  },
  iowa: {
    summary: "Iowa transportation work includes statewide project delivery, public transit, construction programs and support for local governments.",
    sections: [
      { title: "Transportation programs", body: "Iowa's transportation department administers state and federal grant programs for transportation projects involving local governments and other entities." },
      { title: "Transit systems", body: "Public transportation service is delivered through city and regional transit systems across Iowa, with state and federal transit assistance." },
    ],
  },
  kansas: {
    summary: "Kansas infrastructure work spans highways, bridges, public transit, aviation, short-line rail, active transportation and local safety initiatives.",
    sections: [
      { title: "Statewide infrastructure delivery", body: "The Eisenhower Legacy Transportation Program supports practical transportation improvements across highways, bridges, public transit, aviation, short-line rail and bicycle and pedestrian facilities." },
      { title: "Engineering work", body: "Kansas transportation engineering includes planning, design, structures and geotechnical work, construction, safety, maintenance and project delivery. The specific responsibilities depend on the owner, consultant and infrastructure system involved." },
      { title: "Career context", body: "State transportation roles and consulting roles have separate application processes. This page provides market context; any current JobFolder openings are shown above when they are available." },
    ],
  },
  kentucky: {
    summary: "Kentucky transportation work covers highways, aviation, local programs and a statewide network designed to move people and goods.",
    sections: [
      { title: "Engineering disciplines", body: "Kentucky's highway organization includes construction, highway design, structural design, traffic operations, maintenance, planning and professional services." },
      { title: "Local infrastructure", body: "State programs support local governments with transportation alternatives, air-quality, rural and municipal transportation projects." },
    ],
  },
  louisiana: {
    summary: "Louisiana transportation work includes surface transportation, public transit, ports and waterways, freight, rail and aviation.",
    sections: [
      { title: "Project delivery", body: "Louisiana's transportation improvement program schedules highways, bridges, bicycle and pedestrian facilities, safety and congestion-mitigation projects." },
      { title: "Public transportation", body: "State transit programs support rural transportation and mobility services for seniors and people with disabilities." },
    ],
  },
  /* Search Console (Sep–Dec 2026): "engineer maine jobs", "engineering jobs
     in maine", "engineering jobs maine", "maine engineering jobs". Sources:
     maine.gov/dot 2026–2028 Work Plan release and ports program, Maine
     Turnpike Authority O&M reports, maine.gov/professionalengineers FY24
     annual report. */
  maine: {
    summary: "Engineering work in Maine centers on the Maine Department of Transportation (MaineDOT), which is responsible for about 8,800 miles of state highway and 2,800 bridges, alongside the Maine Turnpike, three cargo ports, island ferry service and passenger rail.",
    sections: [
      { title: "MaineDOT Work Plan", body: "MaineDOT publishes a rolling three-year Work Plan of the projects it intends to deliver. The 2026–2028 plan lists 2,599 work items valued at about $3.94 billion, including 302 bridge projects estimated at $706 million and 271 miles of highway construction and rehabilitation." },
      { title: "Maine Turnpike", body: "The Maine Turnpike Authority operates the 109-mile toll section of I-95 between Kittery and Augusta, running through York, Cumberland, Androscoggin and Kennebec counties, with its own capital and maintenance program." },
      { title: "Ports and ferries", body: "MaineDOT's ports program supports cargo port development at Portland, Searsport and Eastport, and Portland is the state's only deep-draft container facility. MaineDOT also operates the Maine State Ferry Service to island communities including Vinalhaven, North Haven and Islesboro." },
      { title: "Passenger rail", body: "The Amtrak Downeaster connects Brunswick, Portland and other Maine stops with Boston, and is managed by the Northern New England Passenger Rail Authority." },
      { title: "Professional engineering licensure", body: "Practicing engineering in Maine requires a license from the State Board of Licensure for Professional Engineers. New applicants qualify by examination, which includes the NCEES FE and PE exams, while engineers already licensed in another state can apply by comity, the route most new Maine licensees take each year." },
      { title: "Career context", body: "MaineDOT and Maine Turnpike Authority positions are filled through their own application processes, separately from JobFolder. Current JobFolder openings in Maine, such as consulting civil engineering roles, are listed at the top of this page." },
    ],
  },
  michigan: {
    summary: "Michigan's transportation network includes nearly 10,000 miles of state highways, regional project delivery and growing mobility programs.",
    sections: [
      { title: "Statewide delivery", body: "Michigan transportation operations use seven regional offices and local service centers for construction and maintenance programs." },
      { title: "Mobility systems", body: "State transportation work includes highway, rail, transit, aeronautics, connected-vehicle and other mobility initiatives." },
    ],
  },
  minnesota: {
    summary: "Minnesota transportation programs span highways, freight, rail, ports, airports, public transit and local transportation projects.",
    sections: [
      { title: "Transportation programs", body: "Minnesota's transportation improvement program schedules and funds state and local transportation projects by fiscal year." },
      { title: "Multimodal systems", body: "State programs include airport development, freight, rail improvement, rural transit, port development and active transportation." },
    ],
  },
  mississippi: {
    summary: "Mississippi transportation planning includes statewide road programs and regional public-transit services that support work, education and community access.",
    sections: [
      { title: "Public transportation", body: "Mississippi public-transit systems provide regional services for employment trips, education, medical appointments and community travel." },
      { title: "Engineering pathways", body: "State transportation education programs introduce students to transportation and civil-engineering problems through practical STEM activities." },
    ],
  },
  /* Search Console (Sep–Dec 2026): "infrastructure jobs" (7 impressions),
     "jobs in infrastructure", "infrastructure careers". Sources: modot.org
     (Statewide Transportation Improvement Program, Missouri's Road and Bridge
     Program, engineering and careers pages). */
  missouri: {
    summary: "Missouri infrastructure work is planned through the Missouri Department of Transportation (MoDOT), which publishes a five-year Statewide Transportation Improvement Program covering highways, bridges, transit, rail, aviation and waterways.",
    sections: [
      { title: "Engineering disciplines", body: "Missouri transportation engineering includes bridge, design, construction, materials, traffic, planning, maintenance and research work." },
      { title: "Five-year improvement program", body: "MoDOT's Statewide Transportation Improvement Program is prepared each year and sets out the construction projects planned over the next five years. It covers highways and bridges, transit, aviation, rail, waterways, bicycle and pedestrian projects, and operations and maintenance." },
      { title: "Bridge program", body: "Missouri's Road and Bridge Program gives bridges a major focus. Focus on Bridges is a program to repair or replace some of the state's worst bridges." },
      { title: "Multimodal systems", body: "State programs provide airport funding, rail administration, public-transit assistance, freight development and waterway support." },
      { title: "Finding Missouri infrastructure roles", body: "MoDOT posts open positions on its careers pages, with separate search pages for each district. Engineers who advance into management are expected to be registered professional engineers. JobFolder lists professional engineering and infrastructure roles open in Missouri; they appear at the top of this page when available." },
    ],
  },
  montana: {
    summary: "Montana transportation work includes statewide planning, highway safety, transit, rail, local-project delivery and resilient infrastructure programs.",
    sections: [
      { title: "Project delivery", body: "Montana transportation programs support design consulting, digital delivery, local project administration, bridge programs and transportation alternatives." },
      { title: "Statewide planning", body: "Montana's statewide transportation planning coordinates projects with state, federal, local and tribal partners." },
    ],
  },
  nebraska: {
    summary: "Nebraska transportation work includes engineering, aviation, planning, maintenance, construction, public transit and local project assistance.",
    sections: [
      { title: "Local infrastructure", body: "Nebraska transportation funding programs support local public agencies with bridge, road, safety and transportation-alternative projects." },
      { title: "Transportation systems", body: "State work includes construction programs, consultant services, safety programs, aeronautics and statewide public-transit options." },
    ],
  },
  nevada: {
    summary: "Nevada transportation work includes freight, rail, aviation, public transit, bicycle and pedestrian programs across the state.",
    sections: [
      { title: "Mobility systems", body: "Nevada transportation programs include fixed-route transit, paratransit, intercity bus, freight, rail and aviation services." },
      { title: "Planning and safety", body: "State programs include transportation reliability, complete streets, traffic-safety engineering, stormwater management and statewide corridor studies." },
    ],
  },
  "new-hampshire": {
    summary: "New Hampshire transportation work includes statewide road, bridge and public-transit programs focused on transportation quality of life.",
    sections: [
      { title: "Public transportation", body: "New Hampshire's transportation department is the state agency responsible for administering federal public-transportation programs." },
      { title: "Project delivery", body: "State transportation programs bring together highway, bridge, transit and local transportation planning work." },
    ],
  },
  "north-dakota": {
    summary: "North Dakota transportation work includes highway, bridge, safety, transit, freight, rail and local funding programs across the state.",
    sections: [
      { title: "Project delivery", body: "State transportation programs cover design, construction, maintenance, operations and snow removal for the highway system." },
      { title: "Statewide planning", body: "The state's transportation improvement program includes highway, bridge, safety, pedestrian and transit projects." },
    ],
  },
  ohio: {
    summary: "Ohio transportation work combines statewide project planning, local delivery programs, construction inspection, traffic and active-transportation initiatives.",
    sections: [
      { title: "Transportation delivery", body: "Ohio's transportation improvement program coordinates managed programs and funding with regional, county, city and transportation-planning partners." },
      { title: "Engineering practice", body: "State training covers access management, bridge scour, construction inspection, CADD, traffic control and roadway-safety subjects." },
    ],
  },
  /* Search Console (Sep–Dec 2026): "infrastructure jobs", "railroad oklahoma
     jobs", "oklahoma railroad jobs", "oklahoma dept of transportation jobs".
     Sources: oklahoma.gov/odot rail programs, careers and Engineer Workforce
     Development pages; ODOT state rail maps. */
  oklahoma: {
    summary: "Oklahoma infrastructure work spans the state highway system, freight and passenger rail, public transit, inland waterways and county road-and-bridge programs, much of it planned and delivered through the Oklahoma Department of Transportation (ODOT).",
    sections: [
      { title: "Transportation delivery", body: "ODOT plans, designs, constructs, operates and maintains the interstate, U.S. and state highway systems, and supports county road-and-bridge improvements across the state." },
      { title: "Railroads in Oklahoma", body: "Freight rail in Oklahoma is carried by Class I railroads, including BNSF and Union Pacific, together with short-line railroads. Passenger service is provided by Amtrak's Heartland Flyer between Oklahoma City and Fort Worth, which is funded by the Oklahoma and Texas transportation departments and runs on BNSF track." },
      { title: "State-owned rail lines", body: "ODOT's rail programs manage state-owned rail properties, lines the state acquired and leases to short-line operators for freight service. The department also plans freight and passenger rail and works on rail safety, including highway-rail crossings." },
      { title: "Working at ODOT", body: "ODOT posts its openings through the state's online application system. New engineers can join the Engineer Development Program, a rotation of about a year through design divisions and field locations that is structured toward professional licensure. Students can apply for summer internships, posted as Engineer Apprentice roles, and ODOT engineering manager postings have required registration as a Professional Engineer in Oklahoma." },
      { title: "Multimodal programs", body: "State programs also include public transit, inland waterways and active transportation." },
      { title: "Career context", body: "Railroad jobs are hired by the railroads themselves, and ODOT positions are filled through the state's own application process; both are separate from JobFolder. This page provides market context, and any JobFolder openings in Oklahoma appear on this page when they are available." },
    ],
  },
  oregon: {
    summary: "Oregon transportation work spans highway engineering, rail, public transit, safety, active transportation and local project support.",
    sections: [
      { title: "Engineering disciplines", body: "Oregon highway programs include bridge, construction, environmental, hydraulic, geotechnical and maintenance engineering." },
      { title: "Public transportation", body: "State public-transportation programs provide grants, policy leadership, training and technical assistance to transportation providers." },
    ],
  },
  "rhode-island": {
    summary: "Rhode Island transportation work includes roads, bridges, rail stations, bike paths and ferry service within one statewide surface-transportation system.",
    sections: [
      { title: "Infrastructure delivery", body: "The state transportation department designs, constructs and maintains surface transportation assets, including roads, bridges, rail stations, bike paths and ferry service." },
      { title: "Long-range investment", body: "Rhode Island's transportation improvement program is a 10-year plan of projects submitted by municipalities and monitored through statewide planning." },
    ],
  },
  "south-carolina": {
    summary: "South Carolina transportation work includes state and local road improvements, safety, active transportation and community infrastructure programs.",
    sections: [
      { title: "Local infrastructure", body: "South Carolina's C Program partners with counties to fund projects on state and county roads and city streets." },
      { title: "Active transportation", body: "State programs support pedestrian facilities, bicycle facilities, streetscaping and safer walking and cycling accommodations." },
    ],
  },
  "south-dakota": {
    summary: "South Dakota transportation work includes highways, bridges, rail, airports, public transit and local transportation improvements.",
    sections: [
      { title: "Statewide delivery", body: "The state transportation department constructs, operates and maintains the state highway system while assisting local governments with transportation improvements." },
      { title: "Multimodal programs", body: "State programs administer assistance for rail-line rehabilitation, airport improvements and public transportation, alongside highway investment." },
    ],
  },
  /* Search Console (Sep–Dec 2026): "infrastructure jobs" (12 impressions),
     "infrastructure careers". Sources: TDOT published planning documents
     (Updated 10-Year Project Plan; FY 25–27 Bridge Program; Transportation
     Engineering Specialist series and Region Transportation Engineer postings),
     tn.gov/tdot. */
  tennessee: {
    summary: "Tennessee infrastructure work is planned through the Tennessee Department of Transportation (TDOT), which publishes multi-year project and bridge plans and hires transportation engineers across the state.",
    sections: [
      { title: "Engineering delivery", body: "Tennessee's transportation engineering teams plan, design, construct and preserve the state's transportation system while supporting project delivery statewide." },
      { title: "Multimodal investment", body: "The state's comprehensive program includes preliminary engineering, functional design, bridge replacement and rehabilitation, safety, traffic operations and roadway preservation." },
      { title: "Multi-year planning", body: "TDOT publishes an updated 10-year project plan, and its bridge program is set out in multi-year schedules such as the FY 2025–2027 Bridge Program. These plans show the infrastructure work scheduled ahead." },
      { title: "Transportation engineering roles", body: "TDOT's posted job descriptions cover several engineering classifications, including Region Transportation Engineer, Statewide Bridge Design Transportation Engineer and the Transportation Engineering Specialist series. Professional engineering licensure and project experience are common requirements for the senior classifications." },
      { title: "Finding Tennessee infrastructure roles", body: "TDOT openings are posted through the state's own careers system. JobFolder lists professional engineering and infrastructure roles open in Tennessee; they appear at the top of this page when available." },
    ],
  },
  utah: {
    summary: "Utah transportation work combines roadway project delivery with transit, aviation and active-transportation planning for a growing statewide network.",
    sections: [
      { title: "Mobility and infrastructure", body: "Utah transportation programs prioritize safe mobility, infrastructure preservation, innovative design and traffic-management strategies." },
      { title: "Transit and aviation", body: "The state's transit division manages fixed-guideway transit projects, while its aeronautics division leads statewide airport, aircraft and air-route planning." },
    ],
  },
  vermont: {
    summary: "Vermont transportation work includes roads, bridges, state-owned railroads, airports, park-and-ride facilities, bicycle and pedestrian paths, and public transit.",
    sections: [
      { title: "Highway project delivery", body: "Vermont's highway organization provides investment planning, engineering design, construction oversight, materials quality, municipal technical support and bridge and culvert maintenance." },
      { title: "Intermodal systems", body: "The state's intermodal organization oversees state-owned rail lines, airports, public transit providers and state-owned rail trails." },
    ],
  },
  maryland: {
    summary:
      "Maryland's transportation network includes highway structures, airport runways, harbor and port facilities within a multimodal system.",
    sections: [
      {
        title: "Infrastructure work",
        body: "Maryland transportation engineering work spans planning, design, construction and maintenance across the state's transportation network.",
      },
      {
        title: "Multimodal delivery",
        body: "The state transportation department includes highway, aviation, port and transit operations within its statewide delivery structure.",
      },
    ],
  },
  "new-mexico": {
    summary:
      "Water management and the state's federal presence shape much of New Mexico's engineering work.",
    sections: [
      {
        title: "Water and drainage",
        body: "Water supply, reuse, aquifer recharge, conservation, arroyos and flood-control design are central parts of the state's infrastructure work.",
      },
      {
        title: "Professional engineering licensure",
        body: "New Mexico licenses engineers through a statewide board; water-related work can also involve the Office of the State Engineer.",
      },
    ],
  },
  "new-york": {
    summary:
      "New York combines dense metropolitan infrastructure programs downstate with state, county and municipal work across the rest of the state.",
    sections: [
      {
        title: "Infrastructure work",
        body: "Downstate work includes transit and rail capital programs, water and sewer systems, bridges, tunnels and complex urban construction.",
      },
      {
        title: "Professional engineering licensure",
        body: "A New York PE license is commonly required for client-facing design; certain New York City filings and inspections can require additional registration.",
      },
    ],
  },
  washington: {
    summary:
      "Washington manages a multimodal transportation system focused on moving people and goods safely and efficiently across the state.",
    sections: [
      {
        title: "Transportation programs",
        body: "Washington's transportation organization includes regional operations, urban mobility programs, rail, freight, ports, public transportation, aviation and active transportation.",
      },
      {
        title: "Engineering delivery",
        body: "Engineering support covers design documentation, constructability review and regional engineering assistance for transportation project delivery.",
      },
    ],
  },
  virginia: {
    summary: "Virginia transportation work includes the building, maintenance and operation of roads, bridges and tunnels, together with investment in airports, seaports, rail and public transportation.",
    sections: [
      { title: "Statewide infrastructure", body: "Virginia maintains one of the country's largest state-maintained highway systems, delivered through nine highway districts that oversee local construction and maintenance." },
      { title: "Structures engineering", body: "The state's bridge organization plans, designs, inspects, maintains and rehabilitates bridges while providing engineering standards, quality assurance and specialist support." },
    ],
  },
  "west-virginia": {
    summary: "West Virginia transportation work combines highway construction and maintenance with public transit, rail, airports, river ports and other multimodal facilities.",
    sections: [
      { title: "Highway infrastructure", body: "West Virginia's highway organization manages statewide highway policies, projects, bridge information, engineering services and transportation planning across a mountain transportation system." },
      { title: "Multimodal connections", body: "The state supports aeronautics, intermodal ports, public-transit programs and essential rail service through an integrated transportation-facilities organization." },
    ],
  },
  wisconsin: {
    summary: "Wisconsin transportation work includes highways, bridges, transit, rail, aviation, ports and harbors, and bicycle and pedestrian systems.",
    sections: [
      { title: "Highways and structures", body: "Wisconsin's transportation department plans, builds and maintains the state highway system and manages inspection information for bridges across the state and local road networks." },
      { title: "Multimodal planning", body: "The state's long-range transportation plan covers roads, transit, walking, bicycling, rail, aviation and water transportation, with support for the full statewide network." },
    ],
  },
  wyoming: {
    summary: "Wyoming transportation work serves a large multimodal system of roads, bridges, air travel, transit, pathways and freight rail.",
    sections: [
      { title: "Engineering and infrastructure", body: "Engineers and technicians at Wyoming's transportation department develop plans and specifications for highway, bridge and related infrastructure improvement projects." },
      { title: "Statewide coordination", body: "The state supports airport improvement, public transit and local planning alongside its highway system, with transit programs administered through the transportation department." },
    ],
  },
  texas: {
    summary:
      "The Texas Department of Transportation describes its work as designing, building, operating and maintaining the state's transportation system with safety as its first priority.",
    sections: [
      {
        title: "Transportation systems",
        body: "TxDOT describes its role as designing, building, operating and maintaining the state's transportation system, with safety as its first priority.",
      },
      {
        title: "Professional engineering licensure",
        body: "Texas licensing guidance covers education, engineering experience, references and the Fundamentals of Engineering examination for PE applicants.",
      },
    ],
  },
  /* Sources: idot.illinois.gov (Rebuild Illinois / Multi-Year Program),
     idfpr.illinois.gov (State Board of Professional Engineers, CORE portal). */
  illinois: {
    summary:
      "Illinois infrastructure work is anchored by the Illinois Department of Transportation (IDOT) and its Multi-Year Improvement Program under Rebuild Illinois, spanning highways, bridges, transit, aviation and ports.",
    sections: [
      {
        title: "Multi-year capital program",
        body: "IDOT publishes a Multi-Year Program that schedules state and local investments across highways, bridges, public transit, rail and aviation, generating ongoing design, structural and construction engineering work.",
      },
      {
        title: "Professional and structural licensure",
        body: "The Illinois Department of Financial and Professional Regulation (IDFPR) oversees both the Professional Engineer (PE) and Structural Engineer (SE) licenses, using its CORE portal for applications, design-firm registrations and renewals.",
      },
      {
        title: "Career context",
        body: "Public-agency positions with IDOT and regional transit agencies follow state and local hiring processes, while consulting firms across Chicago and statewide hire for design and construction oversight. Current Illinois openings on JobFolder appear above.",
      },
    ],
  },
  /* Sources: in.gov/indot (Next Level Roads), in.gov/pla (State Board of
     Registration for Professional Engineers). */
  indiana: {
    summary:
      "Indiana transportation engineering centers on the Indiana Department of Transportation (INDOT), which manages interstates, U.S. routes and state highways alongside the long-term Next Level Roads infrastructure plan.",
    sections: [
      {
        title: "Next Level Roads",
        body: "Indiana's Next Level Roads initiative funds multi-year highway preservation, bridge replacement and corridor capacity improvements across state and local road networks.",
      },
      {
        title: "Professional engineering licensure",
        body: "The Indiana Professional Licensing Agency (PLA) administers the State Board of Registration for Professional Engineers, which oversees PE licensure and continuing education requirements including Indiana statutes and ethics.",
      },
      {
        title: "Career context",
        body: "Engineering consultants and construction firms supporting INDOT corridors and municipal projects recruit across Indianapolis and regional hubs. Current Indiana roles on JobFolder are listed above.",
      },
    ],
  },
  /* Sources: mass.gov/orgs/massachusetts-department-of-transportation-massdot
     (Capital Investment Plan), mass.gov (Board of Registration of Professional
     Engineers and Professional Land Surveyors). */
  massachusetts: {
    summary:
      "Engineering work in Massachusetts is shaped by MassDOT's five-year Capital Investment Plan, which coordinates funding for highways, bridges, the MBTA and regional transit, rail and aeronautics.",
    sections: [
      {
        title: "Capital Investment Plan",
        body: "MassDOT updates a rolling five-year Capital Investment Plan each year, prioritizing asset reliability, bridge and roadway modernization, transit expansion and multimodal corridors.",
      },
      {
        title: "Professional engineering licensure",
        body: "The Board of Registration of Professional Engineers and Professional Land Surveyors, under the Division of Occupational Licensure, oversees EIT certification, PE licensure by exam or comity, and NCEES-based credential review.",
      },
      {
        title: "Career context",
        body: "MassDOT and the MBTA recruit directly through Commonwealth portals, while consulting firms across Greater Boston and central/western Massachusetts work on design and construction inspection. Current openings on JobFolder appear above.",
      },
    ],
  },
  /* Sources: nj.gov/transportation (Capital Program / STIP), njconsumeraffairs.gov
     (State Board of Professional Engineers and Land Surveyors). */
  "new-jersey": {
    summary:
      "New Jersey transportation engineering centers on the New Jersey Department of Transportation (NJDOT) Capital Program and Statewide Transportation Improvement Program (STIP), covering highways, bridges, transit interfaces and local aid.",
    sections: [
      {
        title: "Capital project delivery",
        body: "NJDOT delivers projects through structured phases—from Concept Development through Preliminary Engineering (PE), Final Design and Construction—with environmental, utility and design-exception reviews built into each stage.",
      },
      {
        title: "Professional engineering licensure",
        body: "The New Jersey State Board of Professional Engineers and Land Surveyors, within the Division of Consumer Affairs, issues PE licenses, oversees continuing professional competency requirements and issues Certificates of Authorization for engineering firms.",
      },
      {
        title: "Career context",
        body: "NJDOT and toll-road authorities post agency roles through state channels, while civil, structural and traffic consultants hire across northern, central and southern New Jersey. Current JobFolder openings appear above.",
      },
    ],
  },
  /* Sources: ncdot.gov (STIP / Strategic Prioritization), ncbels.org (North
     Carolina Board of Examiners for Engineers and Surveyors). */
  "north-carolina": {
    summary:
      "North Carolina transportation infrastructure is planned through NCDOT's 10-year State Transportation Improvement Program (STIP), spanning highways, bridges, rail, transit, aviation and ferries.",
    sections: [
      {
        title: "STIP and prioritization",
        body: "NCDOT updates the STIP on a regular cycle using data-driven Strategic Prioritization, relying on traffic modeling, cost estimation and preliminary engineering across state divisions and private prequalified consultants.",
      },
      {
        title: "Professional engineering licensure",
        body: "The North Carolina Board of Examiners for Engineers and Surveyors (NCBELS) regulates individual PE licensure, corporate engineering firm licensing and annual 15-PDH continuing education compliance.",
      },
      {
        title: "Career context",
        body: "NCDOT hires directly through the state employment system, while private consulting firms across Raleigh-Durham, Charlotte and the Piedmont support design and CEI delivery. Current North Carolina openings on JobFolder are listed above.",
      },
    ],
  },
  /* Sources: penndot.pa.gov (Twelve-Year Program), dos.pa.gov (State
     Registration Board for Professional Engineers, Land Surveyors and Geologists). */
  pennsylvania: {
    summary:
      "Pennsylvania transportation planning is governed by PennDOT's multimodal Twelve-Year Program (TYP), updated every two years alongside the State Transportation Commission for highways, bridges, transit, rail and aviation.",
    sections: [
      {
        title: "Twelve-Year Program",
        body: "Required under Act 120, the Twelve-Year Program guides capital allocation across Preliminary Engineering, final design and construction phases for state and regional transportation projects.",
      },
      {
        title: "Professional engineering licensure",
        body: "The State Registration Board for Professional Engineers, Land Surveyors and Geologists, under the Pennsylvania Department of State, oversees NCEES exam eligibility, licensure by exam or endorsement, and biennial 24-PDH renewal.",
      },
      {
        title: "Career context",
        body: "PennDOT and the Pennsylvania Turnpike recruit through Commonwealth systems, while consulting and inspection firms hire across Philadelphia, Pittsburgh, Harrisburg and regional districts. Current Pennsylvania openings on JobFolder appear above.",
      },
    ],
  },
};

export function getStateGuide(slug: string) {
  return stateGuides[slug];
}
