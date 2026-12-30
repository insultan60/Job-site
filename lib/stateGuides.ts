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
    summary: "Engineering work in Alaska centers on the Alaska Department of Transportation and Public Facilities (DOT&PF), which is responsible for more than 5,600 miles of paved and gravel highways, 839 bridges, a rural system of 235 airports, 16 harbors, over 800 public facilities and the Alaska Marine Highway System ferry network.",
    sections: [
      { title: "DOT&PF regions", body: "DOT&PF is organized into three regions: Northern, based in Fairbanks; Central, based in Anchorage; and Southcoast, based in Juneau. Highway, airport and facility projects are delivered through these regional offices, with statewide divisions for aviation, the marine highway, maintenance and operations, facilities and planning." },
      { title: "Statewide Transportation Improvement Program", body: "The 2024–2027 Statewide Transportation Improvement Program (STIP) is DOT&PF's four-year program for preserving and developing the transportation system. Amendment #2, released in February 2025, highlighted $571 million for Alaska Marine Highway ferry and terminal construction, $135 million for Dalton Highway reconstruction and $130 million for the Sterling Highway Cooper Landing Bypass." },
      { title: "Rural aviation system", body: "DOT&PF's Division of Statewide Aviation oversees the development, construction, operation and management of a rural system of 235 airports, and the department reports that 82% of Alaska communities depend on aviation for year-round access. Ted Stevens Anchorage International and Fairbanks International airports are also state-owned." },
      { title: "Alaska Marine Highway System", body: "The Alaska Marine Highway System (AMHS) covers about 3,500 miles of coastline and serves more than 30 communities between Bellingham, Washington, and Dutch Harbor in the Aleutian Chain. DOT&PF lists a fleet of nine vessels, ranging from 181 to 418 feet." },
      { title: "Engineering careers at DOT&PF", body: "DOT&PF engineering jobs are posted through Workplace Alaska, the state's online hiring system. The entry-level Engineering Assistant 1 requires an engineering, architecture or land surveying degree, plus an EIT or LSIT certificate or a passing FE or FS exam if the degree is not ABET-accredited. Engineer/Architect positions require professional registration, and engineers licensed elsewhere must register in Alaska within one year." },
      { title: "Professional engineering licensure", body: "Engineers in Alaska are registered by the State Board of Registration for Architects, Engineers and Land Surveyors. Applicants by examination must pass the NCEES PE exam in their branch and an open-book state jurisprudence exam, and every applicant, including those applying by comity from another state, must complete a board-approved university-level course in cold regions design." },
      { title: "Career context", body: "DOT&PF positions are filled through the State of Alaska's own application process, separately from JobFolder. Any JobFolder openings in Alaska appear on this page when they are available." },
    ],
  },
  alabama: {
    summary: "Engineering work in Alabama centers on the Alabama Department of Transportation (ALDOT), headquartered in Montgomery, along with the largest transportation project in the state's history at Mobile, the Port of Mobile and two Amtrak routes.",
    sections: [
      { title: "Rebuild Alabama Act", body: "The Rebuild Alabama Act, signed in 2019, created new state gas tax revenue for roads and bridges and two local programs funded from it. ATRIP-II receives at least $30 million a year from ALDOT's share, and the Annual Grant Program at least $10 million a year from the state's share. The 2026 ATRIP-II round awarded just over $40 million to 25 projects, bringing the program's total to more than $260 million since 2019." },
      { title: "Mobile River Bridge and Bayway", body: "With a construction cost of $3.2 billion, the I-10 Mobile River Bridge and Bayway project is the largest transportation infrastructure project in Alabama history. ALDOT, acting for the Alabama Toll Road, Bridge and Tunnel Authority, issued notice to proceed to the Kiewit Massman Traylor design-build team in September 2026, with groundbreaking set for October 2, 2026." },
      { title: "Port of Mobile", body: "The Alabama Port Authority oversees the deep-water public port facilities at the Port of Mobile. In October 2025 the Mobile Ship Channel reached its authorized 50-foot depth through the $366 million Mobile Harbor Modernization Project, a state-federal partnership with the U.S. Army Corps of Engineers." },
      { title: "Passenger rail", body: "Amtrak's Crescent, which runs between New York and New Orleans, stops at Anniston, Birmingham and Tuscaloosa. The Mardi Gras Service runs twice daily between Mobile and New Orleans along the Mississippi Gulf Coast." },
      { title: "Professional engineering licensure", body: "Engineers in Alabama are licensed by the Alabama Board of Licensure for Professional Engineers and Land Surveyors. Licensure requires a degree, engineering experience verified by a PE, and passing the NCEES FE and PE exams, and state law has no provision to waive either exam. Engineers licensed elsewhere can apply by comity, and corporations, LLCs and LLPs that offer engineering services must hold a Certificate of Authorization." },
      { title: "Career context", body: "ALDOT positions are filled through the state's own hiring process, separately from JobFolder. Any JobFolder openings in Alabama appear on this page when they are available." },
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
    summary: "Engineering work in Delaware centers on the Delaware Department of Transportation (DelDOT), which maintains 14,402 lane miles of roadway and also runs the state's toll roads through the Delaware Transportation Authority and its statewide transit system through the Delaware Transit Corporation, alongside the state-owned Port of Wilmington.",
    sections: [
      { title: "DelDOT organization", body: "DelDOT's maintenance and operations work is split into four districts: North and Canal cover New Castle County, Central covers Kent County and South covers Sussex County. DelDOT also oversees bridge inspection and reporting under federal rules for bridges in the state, whoever owns them." },
      { title: "Capital Transportation Program", body: "DelDOT's capital work is set out in a six-year Capital Transportation Program (CTP), presented by the Council on Transportation in cooperation with DelDOT. New projects for the FY2027–FY2032 CTP were chosen with the metropolitan planning organizations from their long-range plans." },
      { title: "Toll roads", body: "The Delaware Transportation Authority owns the Delaware Turnpike, an 11.3-mile section of I-95, and the 41-mile Route 1 Toll Road from south of Wilmington to points south of Dover. DelDOT's current toll schedule covers the I-95 Newark toll plaza, Route 1 tolls and the US 301 toll road." },
      { title: "Port of Wilmington", body: "The Port of Wilmington sits on the Delaware River 65 miles from the Atlantic Ocean. It is owned by the Diamond State Port Corporation, a public instrumentality of the state, and run by Enstructure under a long-term concession. A planned Delaware Container Terminal at Edgemoor, about three miles northeast, is expected to handle up to 1.2 million TEUs a year at full buildout." },
      { title: "Transit and rail", body: "The Delaware Transit Corporation operates DART, which ran 54 fixed bus routes as of November 2025, along with paratransit service and the SEPTA Wilmington/Newark commuter rail line. Its fleet at that time was 535 revenue vehicles." },
      { title: "Professional engineering licensure", body: "Professional engineers in Delaware are licensed by the Delaware Association of Professional Engineers (DAPE), a state instrumentality created under Title 24, Chapter 28 of the Delaware Code. Applicants apply by exam, as initial applicants who have already passed the required exams, or by comity if they are licensed in another jurisdiction, and all need at least five professional references, at least three of whom are licensed PEs." },
      { title: "Career context", body: "DelDOT positions, including its civil engineering summer internships posted each spring on the Delaware Employment Link, are filled through the State of Delaware's own hiring process, separately from JobFolder. Any JobFolder openings in Delaware appear on this page when they are available." },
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
    summary: "Engineering work in Georgia is shaped by the Georgia Department of Transportation (GDOT) and a set of state authorities, including the Georgia Ports Authority at Savannah and Brunswick and the State Road and Tollway Authority (SRTA), which runs tolling on metro Atlanta's express lanes and funds local projects through the Georgia Transportation Infrastructure Bank.",
    sections: [
      { title: "Georgia Ports Authority", body: "The Georgia Ports Authority (GPA) operates Garden City Terminal in Savannah, which covers more than 1,500 acres, and the 200-acre Ocean Terminal, which is being renovated. In Brunswick it runs Colonel's Island, an auto and machinery terminal, plus Mayor's Point Terminal, and it operates inland ports in Murray County, Hall County and Bainbridge. GPA describes a self-financed plan of nearly $5 billion over ten years, including five new container ship berths in Savannah and a fourth roll-on/roll-off berth in Brunswick." },
      { title: "Georgia Express Lanes", body: "Georgia Express Lanes are optional, dynamically priced toll lanes alongside metro Atlanta interstates, paid with SRTA's Peach Pass. Corridors include the 12-mile reversible I-75 South Metro lanes in Henry and Clayton counties, 29.7 miles of Northwest Corridor lanes on I-75 and I-575, and the I-85 lanes in Gwinnett County, which a 10-mile extension added to." },
      { title: "Georgia Transportation Infrastructure Bank", body: "SRTA administers the Georgia Transportation Infrastructure Bank (GTIB), which offers grants and low-interest loans for local transportation projects. In December 2026 it approved $44 million for 20 projects, 15 of them in rural communities, and since 2010 it has provided $316 million for 207 projects." },
      { title: "Passenger rail", body: "Amtrak's Crescent, which runs between New York and New Orleans, serves Toccoa, Gainesville and Atlanta in Georgia." },
      { title: "Professional engineering licensure", body: "Engineers in Georgia are licensed by the Georgia Professional Engineers and Land Surveyors Board. Applicants by examination must establish an NCEES Record, pass the FE and the PE exam in their discipline, have at least four years of experience with an ABET-accredited engineering degree, and provide five references, at least three of them licensed PEs. Engineers licensed in another state can apply by comity if they were licensed under requirements equal to or higher than Georgia's." },
      { title: "Career context", body: "GDOT, Georgia Ports Authority and SRTA positions are filled through their own application processes, separately from JobFolder. Any JobFolder openings in Georgia appear on this page when they are available." },
    ],
  },
  hawaii: {
    summary: "Engineering work in Hawaii centers on the Hawaii Department of Transportation (HDOT), which plans, designs, constructs, operates and maintains state transportation facilities through its Highways, Airports and Harbors divisions. Its Highways Division manages about 2,433 miles of paved freeways, highways and roadways on six major islands.",
    sections: [
      { title: "Highways Division", body: "The HDOT Highways Division covers state roads on Oahu, Kauai, Maui, Molokai, Lanai and Hawaii Island, organized through Oahu, Kauai and Maui district offices and a Hawaii (Big Island) branch." },
      { title: "Statewide Transportation Improvement Program", body: "HDOT's Statewide Transportation Improvement Program (STIP) identifies ground transportation projects and programs for federal highway or transit funding. The current FFY 2025–2028 STIP was approved on November 20, 2024. The Oahu and Maui portions are developed as regional Transportation Improvement Programs by their Metropolitan Planning Organizations and added to the STIP unchanged." },
      { title: "Airports and harbors", body: "HDOT operates Hawaii's Statewide Airports System of fifteen airports as a single system for management and financial purposes. Its Harbors Division runs ten commercial harbors in four districts: Nawiliwili and Port Allen on Kauai, Honolulu and Kalaeloa Barbers Point on Oahu, Kahului, Kaunakakai, Kaumalapau and Hana in the Maui District, and Hilo and Kawaihae on Hawaii Island." },
      { title: "Honolulu rail transit", body: "Honolulu's Skyline rail system is built by the Honolulu Authority for Rapid Transportation (HART), a semi-autonomous authority voters created in 2010, and is operated and maintained by the city's Department of Transportation Services rather than HDOT. Skyline runs 16 miles with 13 stations from East Kapolei to the Kalihi Transit Center, after segments opened in June 2023 and October 2025. A third segment adds 3 miles and 6 stations to Civic Center, with passenger service targeted for 2031." },
      { title: "Professional engineering licensure", body: "Engineers in Hawaii are licensed by the Board of Professional Engineers, Architects, Surveyors and Landscape Architects. Hawaii does not license by reciprocity: applicants without a license elsewhere apply by examination, and engineers licensed in another jurisdiction apply by endorsement. Hawaii licenses by discipline, including civil and structural, so experience and the PE exam must match the discipline applied for." },
      { title: "Career context", body: "HDOT positions, including Engineer-in-Training (Civil) and Engineer (Civil) classes in the Highways Division, are recruited through the Hawaii Department of Human Resources Development, separately from JobFolder. Any JobFolder openings in Hawaii appear on this page when they are available." },
    ],
  },
  idaho: {
    summary: "Engineering work in Idaho centers on the Idaho Transportation Department (ITD), which operates and maintains a network of over 12,400 centerline miles of highways and roads and 1,850 bridges, along with 32 state backcountry airstrips through its Division of Aeronautics, 35 rest areas and 12 fixed ports of entry.",
    sections: [
      { title: "Idaho Transportation Board and ITD organization", body: "Under Idaho Code Title 40, Chapter 3, the Idaho Transportation Board is vested with authority over the department and sets state transportation policy. ITD's executive team oversees the Division of Highways, the Division of Motor Vehicles, the Division of Aeronautics and six transportation districts." },
      { title: "Six transportation districts", body: "ITD delivers highway work through six districts, each led by a District Engineer: North Idaho (District 1), North-Central (2), Southwest (3), South-Central (4), Southeast (5) and East Idaho (6). District 3 in southwest Idaho covers just under 22,000 square miles, with about 2,650 lane miles and nearly 400 bridges, and District 6 in eastern Idaho covers just over 19,000 square miles with 2,500 lane miles and nearly 350 bridges." },
      { title: "Professional engineering licensure", body: "Engineers in Idaho are licensed by the Idaho Board of Professional Engineers and Professional Land Surveyors. Engineers already licensed in another jurisdiction can apply by comity, provided their education, experience and examinations meet Idaho's requirements." },
      { title: "Career context", body: "ITD positions are filled through the state's own application process, separately from JobFolder. Any JobFolder openings in Idaho appear on this page when they are available." },
    ],
  },
  iowa: {
    summary: "Engineering work in Iowa centers on the Iowa Department of Transportation (Iowa DOT), which is responsible for the primary highway system of interstate, U.S. and Iowa-signed routes. That system totaled 9,631 miles on January 1, 2025, about 8.1% of the state's road network; most remaining roads are county secondary roads and city streets, making county engineering a large part of the state's road work.",
    sections: [
      { title: "Iowa Transportation Improvement Program", body: "The Iowa Transportation Commission approves a rolling five-year Iowa Transportation Improvement Program each June. The FY 2026–2030 Program, approved in June 2025, forecast about $4.3 billion in state and federal funding, including about $3.8 billion for existing highways and bridges and nearly $1.6 billion in additional bridge investments. Poor-condition bridges on the state system fell from 256 in 2006 to 26 in 2025." },
      { title: "County and city roads", body: "As of January 1, 2025, Iowa had 30,547 miles of farm-to-market roads, 59,018 miles of other secondary roads and 15,847 miles of municipal streets. Iowa Code 309.17 requires each county board of supervisors to employ one or more licensed civil engineers as county engineers." },
      { title: "Road Use Tax Fund", body: "Road funding is collected mainly in the Road Use Tax Fund and distributed by the formula in Iowa Code 312.2: 47.5% to the Primary Road Fund, 24.5% to the Secondary Road Fund, 20.0% to the Cities Street Construction Fund and 8.0% to the Farm-to-Market Road Fund. A separate TIME-21 Fund collected $225.0 million in FY 2025." },
      { title: "Mississippi River bridges", body: "Iowa and Illinois share equally the cost of replacing two Quad Cities river crossings. The I-80 Mississippi River Bridge replacement is programmed at $481 million, with work on a new eastbound span to begin in 2028 and last up to four construction seasons. The U.S. 67 Centennial Bridge, programmed at $300 million, is expected to start construction after the I-80 bridges are finished, likely around 2032." },
      { title: "Professional engineering licensure", body: "Engineers in Iowa are licensed by the Engineering and Land Surveying Examining Board, created in 1919. New applicants qualify by examination, and engineers licensed in another jurisdiction can apply by comity, which requires the FE exam (waivable for graduates of a satisfactory program with ten or more years of experience) and the PE exam. Iowa also offers licensure by verification under Iowa Code 272C.12." },
      { title: "Career context", body: "Iowa DOT positions are posted on the State of Iowa's job site, separately from JobFolder. The state's entry engineering class, Transportation Engineer Associate, covers introductory work toward the PE exam and may require EIT certification and PE licensure after hire. Any JobFolder openings in Iowa appear on this page when they are available." },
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
    summary: "Engineering work in Kentucky centers on the Kentucky Transportation Cabinet (KYTC), whose Department of Highways maintains more than 27,000 miles of state roads through 12 highway districts. KYTC says it owns and maintains the nation's 7th largest bridge network and 8th largest pavement network.",
    sections: [
      { title: "KYTC highway districts", body: "Kentucky is divided into 12 highway districts, each covering between 7 and 12 of the state's 120 counties. The Department of Highways handles planning, engineering, right-of-way, construction, traffic and maintenance, through divisions that include Highway Design, Structural Design, Construction, Materials, Traffic Operations and Program Management." },
      { title: "2026 Enacted Highway Plan", body: "Kentucky's six-year highway plan is enacted by the General Assembly every two years. Funding estimates in the 2026 Enacted Highway Plan for FY 2027 through FY 2032 total nearly $9.5 billion, including $6.5 billion in federal funds, and the plan adds $230 million in state General Funds for a Construction Ready Projects program covering 36 projects across all 12 highway districts." },
      { title: "Major river crossings and corridors", body: "The 2026 plan names the I-71/75 Brent Spence Bridge Corridor in Northern Kentucky, the I-69 Ohio River Crossing between Henderson and Evansville, and the four-lane Mountain Parkway Extension from Salyersville to Prestonsburg as major projects. Kentucky and Ohio received $1.6 billion in federal grants for the Brent Spence project in 2022, and Kentucky and Indiana plan to toll the I-69 crossing." },
      { title: "KYTC Civil Engineering Scholarship", body: "Since 1948, KYTC has offered a four-year Civil Engineering Scholarship for students at the University of Kentucky, the University of Louisville and Western Kentucky University. Recipients may get summer work with the Cabinet and owe one year of full-time KYTC employment after graduation for each school year on the scholarship." },
      { title: "Professional engineering licensure", body: "Practicing engineering in Kentucky requires a license from the Kentucky State Board of Licensure for Professional Engineers and Land Surveyors. New applicants qualify by examination, with an EAC/ABET-accredited degree, the NCEES FE and PE exams and four years of progressive experience, while engineers licensed in another jurisdiction can apply by endorsement with an NCEES Record that includes a license verification." },
      { title: "Career context", body: "KYTC positions are filled through the Commonwealth's own application processes, separately from JobFolder. Any JobFolder openings in Kentucky appear on this page when they are available." },
    ],
  },
  louisiana: {
    summary: "Engineering work in Louisiana spans the Louisiana Department of Transportation and Development (DOTD), the coastal protection and restoration program led by the Coastal Protection and Restoration Authority (CPRA), and the deep-draft ports along the lower Mississippi River.",
    sections: [
      { title: "CPRA coastal Annual Plan", body: "CPRA leads Louisiana's coastal protection and restoration effort, guided by the 2023 Coastal Master Plan, the fourth master plan the state has produced. The Legislature unanimously adopted CPRA's $1.54 billion Fiscal Year 2027 Annual Plan in 2026, which allocates $1.21 billion to construction and covers 143 active projects plus operation, maintenance and monitoring of 188 completed projects." },
      { title: "Port of South Louisiana", body: "The Port of South Louisiana's jurisdiction covers 54 miles of the Mississippi River across St. Charles, St. John the Baptist and St. James parishes. The port reports 248.3 million short tons of total trade in 2025." },
      { title: "Working at DOTD", body: "DOTD hires entry-level engineers as Engineer Intern positions through Louisiana State Civil Service. Postings require eligibility for a Louisiana Engineer Intern Certificate, which is issued by the state engineering licensing board." },
      { title: "Professional engineering licensure", body: "Practicing engineering in Louisiana requires a license from the Louisiana Professional Engineering and Land Surveying Board (LAPELS). Applicants qualify by exam or by comity in a two-step process, an NCEES Record plus a separate LAPELS application, and both routes generally require the FE and PE exams and four years of verified experience for EAC/ABET graduates. Engineering technology degrees alone do not qualify for PE licensure." },
      { title: "Career context", body: "DOTD and CPRA positions are filled through their own application processes, separately from JobFolder. Any JobFolder openings in Louisiana appear on this page when they are available." },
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
    summary: "Engineering work in Michigan involves the Michigan Department of Transportation (MDOT), which sponsors three Amtrak passenger routes and owns most of the Kalamazoo–Dearborn rail corridor. Other major structures include the Mackinac Bridge, operated by the Mackinac Bridge Authority.",
    sections: [
      { title: "State-supported passenger rail", body: "MDOT partners with Amtrak on three state-supported routes to Chicago: the Wolverine from Pontiac and Detroit (three round trips daily), the Blue Water from Port Huron, and the Pere Marquette from Grand Rapids. In FY 2025, MDOT paid $20.2 million in operating payments for these routes, which carried a combined 713,343 riders." },
      { title: "Michigan Line corridor", body: "The Michigan Line is a 231-mile rail corridor between Dearborn and Porter, Indiana. Amtrak owns the 96-mile Porter–Kalamazoo segment and operates and maintains the 135-mile Kalamazoo–Dearborn segment, nearly all of which MDOT owns, and track from Porter to Albion now supports top speeds of up to 110 mph." },
      { title: "Mackinac Bridge", body: "The Mackinac Bridge links Michigan's Upper and Lower peninsulas across the Straits of Mackinac and has a total length of 26,372 feet. It opened to traffic on November 1, 1957, and is operated by the Mackinac Bridge Authority." },
      { title: "Professional engineering licensure", body: "Practicing engineering in Michigan requires a license from the Michigan State Board of Professional Engineers, administered by the Department of Licensing and Regulatory Affairs (LARA)." },
      { title: "Career context", body: "MDOT positions are filled through the state's own application processes, separately from JobFolder. Any JobFolder openings in Michigan appear on this page when they are available." },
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
    summary: "Engineering work in Mississippi centers on the Mississippi Department of Transportation (MDOT), which is responsible for about 11,000 centerline miles (30,000 lane miles) of highway and more than 5,800 bridges, and which also oversees aeronautics, rail, ports and waterways, and public transit.",
    sections: [
      { title: "MDOT districts", body: "MDOT reports to the Mississippi Transportation Commission and runs its highway work through six district offices: District 1 (Tupelo), District 2 (Batesville), District 3 (Yazoo City), District 5 (Newton), District 6 (Hattiesburg) and District 7 (McComb)." },
      { title: "Three-Year Plan", body: "State law requires MDOT to prepare a three-year plan for maintaining and building the State Highway System, organized into maintenance and pavement, bridge, safety, capacity and operational programs; the draft plan covers October 2025 through September 2028. The Legislature also set aside $450 million in 2023 to advance capacity projects, plus $250 million in 2024 for MS 7 in Lafayette County and I-55 in DeSoto County." },
      { title: "Bridges and new revenue", body: "Of the 5,844 bridges MDOT maintains, 2,565 were rated fair and 175 poor as of July 2026, and 387 are posted for reduced weights. MDOT expects to spend about $180 million a year on bridge replacement and repair, against a replacement backlog of nearly $2.5 billion. A 9-cent-per-gallon fuel tax increase passed in 2025 is expected to give MDOT about $164 million a year in added revenue once fully phased in by fiscal 2028." },
      { title: "Port of Gulfport", body: "The Mississippi State Port Authority, an enterprise agency of the state, runs the Port of Gulfport, with a 300-acre deep-water port and a 116-acre inland port facility handling refrigerated, container, bulk and project cargo." },
      { title: "Professional engineering licensure", body: "Practicing engineering in Mississippi requires a license from the Mississippi Board of Licensure for Professional Engineers and Surveyors. Initial licensure by examination is open to Mississippi residents and requires the FE and PE exams plus four years of qualifying experience, while engineers licensed elsewhere can apply by comity but must still have passed both exams." },
      { title: "Career context", body: "MDOT and Mississippi State Port Authority positions are filled through their own application processes, separately from JobFolder. Any JobFolder openings in Mississippi appear on this page when they are available." },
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
    summary: "Engineering work in Montana centers on the Montana Department of Transportation (MDT), which plans, designs, builds and maintains the statewide highway and bridge network. Its Maintenance Program is responsible for more than 25,000 lane miles of roadway, and the department also handles aviation, rail planning, highway traffic safety, transit assistance, and vehicle weight and dimension permitting and enforcement.",
    sections: [
      { title: "Commission and districts", body: "A five-member Transportation Commission appointed by the Governor sets MDT's priorities and divides funding among Montana's five financial districts according to statutory guidelines, department recommendations and community input. A separate nine-member Board of Aeronautics, also appointed by the Governor, sets priorities for the department's aeronautics grants." },
      { title: "Aeronautics", body: "MDT's Aeronautics Program runs a loan and grant program that funds airport improvement projects by airport sponsors, and it coordinates aerial search and rescue. The program also operates the commercial service Yellowstone Airport just north of West Yellowstone, which has an 8,400-foot runway and is typically open six months a year, along with 13 other state-owned or state-operated airports." },
      { title: "Passenger rail", body: "Amtrak's Empire Builder, which runs from Chicago to Seattle and Portland, serves 12 Montana stations across the northern part of the state, from Wolf Point and Havre in the east, through East Glacier Park and West Glacier, to Whitefish and Libby in the northwest." },
      { title: "MDT/MSU Design Unit", body: "MDT and Montana State University have run the MDT/MSU Design Unit since 1992. In this cooperative program, MDT engineers supervise student employees from an office on the Bozeman campus, and the students earn academic credit while working on MDT projects with MDT standards and design tools. According to MDT, 65 participants have joined the department after graduating." },
      { title: "Professional engineering licensure", body: "Practicing engineering in Montana requires a license from the Montana Board of Professional Engineers and Professional Land Surveyors. Applicants by examination take the NCEES PE exam, and most must also have passed the FE exam. Engineers licensed in another state can apply by comity, and those who lacked Montana's required experience when first licensed need two years of post-licensure experience for each year short." },
      { title: "Career context", body: "MDT positions are filled through the department's own application process, separately from JobFolder. Any JobFolder openings in Montana appear on this page when they are available." },
    ],
  },
  nebraska: {
    summary: "Engineering work in Nebraska centers on the Nebraska Department of Transportation (NDOT), which publishes an annual Surface Transportation Program Book of highway projects planned for the next six years. Much of its recent expansion work is on the Nebraska Expressway System, using bond financing approved by the Nebraska State Highway Commission.",
    sections: [
      { title: "Surface Transportation Program", body: "NDOT's FY 2026 Surface Transportation Program Book is valued at $722 million and covers more than 560 miles of the state highway system through 92 individual projects. Examples include improvements to more than 40 miles of Interstate between Lincoln and Kimball, expansion of I-680 in the Omaha metro, and cable median guardrail in Hamilton County." },
      { title: "US-275 and highway bonds", body: "In 2023 the Nebraska State Highway Commission was authorized to bond-finance projects under the Build Nebraska Act, including the Nebraska Expressway System. In December 2024 it approved the state's first highway bond issuance, of up to $200 million, to finish the US-275 expressway. Construction on the last segment, Wisner to West Point, was set to begin in spring 2026, with the full corridor expected to open by the end of 2028." },
      { title: "Passenger rail", body: "Amtrak's California Zephyr, which runs between Chicago and Emeryville, California, crosses Nebraska with stops in Omaha, Lincoln, Hastings, Holdrege and McCook." },
      { title: "Professional engineering licensure", body: "Practicing engineering in Nebraska requires a license from the State of Nebraska Board of Engineers and Architects. New applicants need an accredited engineering degree, passing scores on the NCEES FE and PE exams, at least four years of progressive engineering experience, and a pass on the Board's exam on the Nebraska Engineers and Architects Regulation Act. Engineers licensed elsewhere apply by comity, and those with an NCEES Record carrying the Model Law Engineer designation may receive a conditional license from Board staff." },
      { title: "Career context", body: "NDOT positions are filled through the department's own application process, separately from JobFolder. Any JobFolder openings in Nebraska appear on this page when they are available." },
    ],
  },
  nevada: {
    summary: "Engineering work in Nevada centers on the Nevada Department of Transportation (NDOT), headquartered in Carson City, which manages a state highway network of 5,406 centerline miles (13,810 lane miles) and 1,377 bridges. It is organized into three districts with main offices in Las Vegas, Reno and Elko, each led by a district engineer.",
    sections: [
      { title: "Board and performance reporting", body: "The Governor chairs NDOT's Transportation Board of Directors, which also includes the Lieutenant Governor and the State Controller. NDOT reports yearly to the Board and the Legislature in its Performance Management Report; the 2026 report found that in FY 2026, 97% of completed contracts came in within budget and 92% were finished on schedule." },
      { title: "Major projects", body: "Under Assembly Bill 595 (2007), NDOT reports quarterly on every project with preliminary costs over $100 million. Southern Nevada projects include an environmental study of I-15 from Flamingo Road to Sahara Avenue, scheduled for 2023–2028. In the north, Reno Spaghetti Bowl Phase 2 would rebuild I-80 east of the I-80/I-580/US-395 interchange to East McCarran Boulevard, including replacing the I-80 bridge over the Nugget Casino and building a new interchange at Kietzke Lane." },
      { title: "Bridges", body: "More than 40% of the 1,377 bridges in NDOT's asset management inventory are over 50 years old, and NDOT is using an age-and-condition analysis to scope bridge replacements across the state. Its asset management targets are more than 35% of bridges in good condition and less than 7% in poor condition, and the 2026 report found all four bridge condition targets were met." },
      { title: "Passenger rail", body: "Amtrak's California Zephyr, which runs between Chicago and Emeryville, California, serves Nevada with stops in Reno, Winnemucca and Elko." },
      { title: "Professional engineering licensure", body: "Practicing engineering in Nevada requires a license from the Nevada Board of Professional Engineers and Land Surveyors. New applicants generally need the NCEES FE exam, the PE exam in their discipline, and at least four years of progressive experience, two of them under a PE in the same discipline, while engineers licensed in another US state or territory can apply by comity by sending their NCEES Record to Nevada and completing a short state application." },
      { title: "Career context", body: "NDOT positions are filled through the department's own application process, separately from JobFolder. Any JobFolder openings in Nevada appear on this page when they are available." },
    ],
  },
  "new-hampshire": {
    summary: "Engineering work in New Hampshire centers on the New Hampshire Department of Transportation (NHDOT), which manages about 4,600 centerline miles of roadway and 2,160 state bridges, alongside the state's turnpike system, 194 miles of active state-owned rail line, 25 publicly accessible airports and 11 local public transit systems.",
    sections: [
      { title: "NHDOT organization", body: "NHDOT is led by a commissioner, with an assistant commissioner who also serves as chief engineer. Its divisions cover project development, operations, finance, aeronautics, rail and transit, and policy and administration, and its engineering bureaus include Bridge Design, Highway Design, Bridge Maintenance, Construction, Materials and Research, Traffic, Turnpikes and Highway Maintenance." },
      { title: "Ten Year Plan", body: "NHDOT programs its capital work through a Ten Year Transportation Improvement Plan, updated every two years. The draft 2027–2036 plan, as presented in December 2025, assumed level federal revenue of about $235 million a year and kept core programs such as paving, bridges, guardrail, culverts and safety at $150 million a year. NHDOT reported that rising costs left the plan overprogrammed by about $400 million, so 49 of 88 individual projects were removed or delayed." },
      { title: "New Hampshire Turnpike System", body: "NHDOT's Bureau of Turnpikes runs a three-segment toll system that is 89 miles long, with 172 bridges and seven toll plazas. It is an enterprise fund, so all turnpike revenue must be spent on the system, and in fiscal year 2024 it handled 118 million transactions and $161 million in revenue." },
      { title: "Bridges", body: "Based on its 2023 Bridge Report, NHDOT counts 2,160 state bridges and 1,698 municipal bridges, of which 112 state and 212 municipal bridges are on the Red List of bridges in poor condition. All bridges are inspected every two years, and Red List bridges more often." },
      { title: "Career context", body: "NHDOT positions are filled through the state's own application process, separately from JobFolder. Any JobFolder openings in New Hampshire appear on this page when they are available." },
    ],
  },
  "north-dakota": {
    summary: "Engineering work in North Dakota centers on the North Dakota Department of Transportation (NDDOT), which is responsible for building, maintaining and controlling the 7,415-mile state highway system, while counties, cities and townships are responsible for their own roads.",
    sections: [
      { title: "NDDOT districts", body: "NDDOT runs eight district offices, in Bismarck, Devils Lake, Dickinson, Fargo, Grand Forks, Minot, Valley City and Williston, each with a district engineer responsible for construction and maintenance. In fiscal year 2024 the state highway system made up 7,415 of North Dakota's 88,447 road miles, alongside 15,619 miles of county roads and 4,361 miles of city streets." },
      { title: "2025–27 transportation funding", body: "The 2025 Legislative Assembly gave NDDOT $1.7 billion for transportation projects in the 2025–27 biennium: $1.2 billion in federal funds and $500 million in state and local matching funds. It also provided $230 million for the flexible transportation fund, which makes grants and allocations for state and local road projects, and $242.3 million for counties, cities and townships through the highway tax distribution fund." },
      { title: "2026 construction season", body: "NDDOT's 2026 construction season included about $700 million in projects statewide. Major work included the 42nd and DeMers underpass in Grand Forks, U.S. Highway 85 reconstruction south of Watford City, Memorial Highway in Mandan and I-94 reconstruction east of Bismarck." },
      { title: "Passenger rail", body: "Amtrak's Empire Builder, which runs from Chicago to Portland and Seattle, crosses North Dakota with stops at Fargo, Grand Forks, Devils Lake, Rugby, Minot, Stanley and Williston." },
      { title: "Professional engineering licensure", body: "Practicing engineering in North Dakota requires registration with the North Dakota State Board of Registration for Professional Engineers and Land Surveyors (NDPELS). First-time applicants who hold no license elsewhere apply by examination, and engineers licensed in another jurisdiction apply by endorsement, with applications that can be supported by an NCEES Record." },
      { title: "Career context", body: "NDDOT positions are filled through the state's own application process, separately from JobFolder. Any JobFolder openings in North Dakota appear on this page when they are available." },
    ],
  },
  ohio: {
    summary: "Engineering work in Ohio centers on the Ohio Department of Transportation (ODOT), which maintains more than 43,000 lane miles of the state's roadway system, alongside the 241-mile Ohio Turnpike. Ohio has the fifth-largest Interstate system in the country, and ODOT maintains the third-highest number of bridges of any state DOT.",
    sections: [
      { title: "ODOT districts and delivery model", body: "ODOT has nearly 5,000 employees, 12 district offices and full-service highway maintenance facilities in every county. The districts handle planning, engineering, construction and maintenance in their regions under Central Office oversight in Columbus. Private consultants and contractors do nearly all design and construction work, with ODOT overseeing quality." },
      { title: "Construction program", body: "In state fiscal year 2025, ODOT began about 590 statewide projects worth about $2.5 billion and 274 local projects totaling $496 million, the largest single-season investment in its history at the time. ODOT called its 2026 construction season a record at $3.4 billion, covering 977 new projects, about 4,562 miles of roadway and 739 bridges." },
      { title: "Major Northeast Ohio projects", body: "Projects underway in the 2026 season include a $328 million rebuild of I-90 between East 9th Street and Carnegie Avenue in Cleveland (pavement and five bridges), a $157.6 million replacement of the SR 8 hi-level bridge in Summit County, and a $115.8 million reconstruction of I-90 in Lorain County that adds a lane in each direction." },
      { title: "Ohio Turnpike", body: "The Ohio Turnpike and Infrastructure Commission, which is separate from ODOT, operates and maintains the 241-mile toll road. The turnpike crosses northern Ohio between the Indiana and Pennsylvania state lines and carries parts of I-76, I-80 and I-90." },
      { title: "Professional engineering licensure", body: "Practicing engineering in Ohio requires registration with the Ohio State Board of Registration for Professional Engineers and Surveyors. The examination route requires passing the NCEES FE exam, completing four years of progressive engineering experience under a professional engineer (eight years for ETAC/ABET engineering technology graduates) and passing the NCEES PE exam. Engineers licensed in another state can apply by comity if their original license met standards equal to Ohio's." },
      { title: "Career context", body: "ODOT and Ohio Turnpike and Infrastructure Commission positions are filled through their own application processes, separately from JobFolder. Any JobFolder openings in Ohio appear on this page when they are available." },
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
    summary: "Engineering work in Oregon centers on the Oregon Department of Transportation (ODOT), which organizes the state into five geographic regions and owns 2,786 bridges on the state highway system. Its work also includes seismic resilience, the I-5 Interstate Bridge Replacement with Washington, and the Oregon portion of Amtrak Cascades passenger rail.",
    sections: [
      { title: "2027–2030 STIP", body: "The Oregon Transportation Commission adopted the 2027–2030 Statewide Transportation Improvement Program (STIP) in June 2026. The Federal Highway Administration and Federal Transit Administration approved it in October 2026, and it took effect on October 14, 2026. The commission divides STIP funding among system enhancement, preservation, safety, non-highway and local road programs." },
      { title: "Bridges and seismic resilience", body: "According to ODOT's 2025 Bridge Condition Report, about 40% of the state highway bridge inventory was built between 1951 and 1970, and the agency replaces an average of only three bridges a year. ODOT's seismic program has completed retrofits on the southern portion of U.S. 97, a designated north–south lifeline route after a major earthquake. Construction is underway on the I-205 Abernethy Bridge and on the final bridge project to make Oregon 58 seismically resilient." },
      { title: "Interstate Bridge Replacement", body: "The Interstate Bridge Replacement Program, a joint effort with the Washington State Department of Transportation, is planning an earthquake-resilient I-5 bridge across the Columbia River. The bridge will include a shared-use path and space for future light rail. The program issued a request for proposals for the Columbia River Bridge Replacement project on November 23, 2026." },
      { title: "Amtrak Cascades", body: "ODOT runs Amtrak Cascades service in partnership with WSDOT and Amtrak. The Oregon portion offers two daily round trips between Eugene and Seattle, with Oregon stops at Eugene, Albany, Salem, Oregon City and Portland. The full corridor serves 18 cities on 467 track miles." },
      { title: "Professional engineering licensure", body: "Engineers in Oregon are licensed by the Oregon State Board of Examiners for Engineering and Land Surveying (OSBEELS). Applicants must show proof of passing approved exams, beginning with an NCEES fundamentals exam for engineer intern registration. Applications, including those for Oregon-specific examinations, are submitted through the MyOSBEELS portal." },
      { title: "Career context", body: "ODOT positions are filled through its own application process, separately from JobFolder. Any JobFolder openings in Oregon appear on this page when they are available." },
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
    summary: "Engineering work in South Carolina centers on the South Carolina Department of Transportation (SCDOT), which plans, builds, maintains and operates the fourth-largest state-maintained highway system in the nation. The system covers about 41,000 miles of road and 8,400 bridges, including 800 miles of Interstate.",
    sections: [
      { title: "10-Year Plan", body: "SCDOT's current 10-year plan, funded through the 2017 roads bill (Act 40), runs through the end of 2027 and focuses on rural road safety, paving, bridges and Interstates. As of September 2026, 489 of the 550 targeted bridges had advanced to construction or been completed, and 1,265 miles of rural road safety improvements were underway or finished. Nearly a quarter of the state highway network had been put under contract for repaving since 2017." },
      { title: "Interstate corridor projects", body: "SCDOT is pursuing three major Interstate corridor projects: I-26 between Columbia and Charleston (estimated at $3.03 billion in 2026), I-95 between Georgia and Point South ($2.27 billion), and Carolina Crossroads at the I-20/I-26/I-126 interchange in Columbia ($2.751 billion). SCDOT has also broken ground on replacing the four 1968 I-95 bridges over Lake Marion, backed by $175 million in discretionary grant funding." },
      { title: "Bridge needs", body: "More than 2,400 of the state's 8,400 bridges are over 60 years old. At the time of SCDOT's 2026 accountability report, about 78 bridges were closed and 674 were load-restricted. A $23.5 million federal BUILD grant will replace 18 bridges across nine counties, with design and construction expected to begin in 2027." },
      { title: "Agency modernization", body: "Under new legislation, SCDOT becomes a cabinet agency on January 1, 2027. The Transportation Commission is abolished, and the Secretary of Transportation reports directly to the Governor. The legislation also adds procurement authorities, supports the state's pursuit of NEPA assignment, and opens the way for a public-private partnership office to manage potential toll-optional \"choice lane\" projects." },
      { title: "Professional engineering licensure", body: "Engineers in South Carolina are licensed by the South Carolina State Board of Registration for Professional Engineers and Surveyors. The examination route includes the NCEES FE and PE exams. Engineers licensed in another jurisdiction under comparable requirements can be considered for licensure by comity without further written examination, and Model Law Engineers can apply using their NCEES Record." },
      { title: "Career context", body: "SCDOT positions are filled through its own application process, separately from JobFolder, and are posted by district on the State of South Carolina's job site. Any JobFolder openings in South Carolina appear on this page when they are available." },
    ],
  },
  "south-dakota": {
    summary: "Engineering work in South Dakota centers on the South Dakota Department of Transportation (SDDOT), which maintains about 7,794 miles of state highway, roughly 9.4% of the state's 82,501 road miles but about 68% of all vehicle miles traveled, alongside state rail, aviation and public transit programs.",
    sections: [
      { title: "SDDOT regions", body: "SDDOT is organized into four regions, with region and area offices in Aberdeen, Mitchell, Pierre and Rapid City and its central office in Pierre. The department's responsibilities include building, operating and maintaining the state highway system, aiding local governments with transportation improvements, administering rail line rehabilitation assistance and running airport improvement and public transportation programs." },
      { title: "2027–2030 STIP", body: "SDDOT's 2027–2030 Statewide Transportation Improvement Program (STIP) received final approval from the South Dakota Transportation Commission on August 27, 2026, and has also been approved by FHWA and FTA. It projects federal highway funding of $704.2 million in federal fiscal year 2027, rising to $742.5 million in 2030. A separate Developmental STIP lets the department start surveys, scoping and design for projects planned for years five through eight." },
      { title: "State-owned rail", body: "After the Milwaukee Road's 1980 embargo threatened more than half of South Dakota's operating rail mileage, the state bought essential lines for which no private solution could be found. It sold its 373.6-mile Core System to BNSF Railway in 2005. Rail line rehabilitation is now funded through South Dakota Railroad Board loans, federal grants and operator funding; for example, a 2021 federal RAISE grant is funding an 87.7-mile mainline rehabilitation on the Rapid City, Pierre & Eastern Railroad between Fort Pierre and Rapid City." },
      { title: "Working at SDDOT", body: "SDDOT openings are posted on the State of South Dakota job site, linked from the department's careers page, and job seekers can join a jobs email list for new postings. The department also offers internships at locations including Pierre, Rapid City, Sioux Falls, Mitchell and Aberdeen." },
      { title: "Professional engineering licensure", body: "Professional engineers in South Dakota are licensed by the Board of Technical Professions. Applicants by examination must pass the NCEES Fundamentals of Engineering (FE) and Principles and Practice of Engineering (PE) exams. Engineers licensed in another state can apply by comity, and the board may require any examinations it considers necessary." },
      { title: "Career context", body: "SDDOT positions are filled through the State of South Dakota's own application process, separately from JobFolder. Any JobFolder openings in South Dakota appear on this page when they are available." },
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
    summary: "Engineering work in Utah centers on the Utah Department of Transportation (UDOT), which oversees state roads, highways and freeways through four regional offices and plans highway, transit and airport projects through a six-year Statewide Transportation Improvement Program (STIP).",
    sections: [
      { title: "UDOT regions", body: "Region One, based in Ogden, covers Box Elder, Cache, Davis, Morgan, Rich and Weber counties. Region Two, based in Salt Lake City, covers Salt Lake, Summit and Tooele counties, and Region Three, based in Orem, covers Utah, Daggett, Duchesne, Juab, Uintah and Wasatch counties. Region Four, based in Richfield, covers the remaining 14 counties of central and southern Utah. Staff in each region oversee administration, construction and maintenance of the state routes in their area." },
      { title: "2026 construction program", body: "In March 2026, UDOT announced that 176 new construction projects worth $2.8 billion would start during the year, with another 57 projects continuing. The largest is a $621 million, 2.8-mile freeway-to-freeway connection at 2100 North in Utah County with 14 new bridges. Others include a $385 million project at 1800 North and I-15 in Davis County, a $361 million 5600 South project in Weber County and a $225 million extension of SR-177 (West Davis Highway)." },
      { title: "FrontRunner 2X", body: "UDOT and the Utah Transit Authority (UTA) are planning FrontRunner 2X, which adds 11 double-track sections and 10 new trains to the 83-mile FrontRunner commuter rail corridor through Weber, Davis, Salt Lake and Utah counties so trains can run every 15 minutes at peak times. The project team says construction could begin in late 2026, with substantial completion expected in 2029, depending on federal grants." },
      { title: "Rotational Engineer Program", body: "UDOT runs a four-year Rotational Engineer Program for newly graduated engineers, with rotations through areas such as construction, roadway design, structures, maintenance and materials. Positions open periodically and are posted on the State of Utah jobs site at governmentjobs.com/careers/utah." },
      { title: "Professional engineering licensure", body: "Professional engineers in Utah are licensed by the Division of Professional Licensing (DOPL) under the Professional Engineers and Professional Land Surveyors Licensing Act. Applicants generally must pass the NCEES FE and PE exams and complete four years of qualifying experience supervised by a licensed professional engineer. Engineers licensed in another jurisdiction can apply by endorsement, and certain exams may be waived for applicants who meet experience requirements." },
      { title: "Career context", body: "UDOT positions are filled through the State of Utah's own application process, separately from JobFolder. Any JobFolder openings in Utah appear on this page when they are available." },
    ],
  },
  vermont: {
    summary: "Engineering work in Vermont centers on the Vermont Agency of Transportation (VTrans), which is responsible for about 2,708 miles of state highway across nine transportation districts, as well as state-owned rail lines, public transit and aviation programs.",
    sections: [
      { title: "Highway network", body: "VTrans's 2026 highway mileage summary, with figures as of February 10, 2026, lists 2,708 miles of state highway and about 14,180 miles of state highway and Class 1–3 town highway combined, divided among nine transportation districts. Besides state highways and bridges, the annual Transportation Program funds town highway aid and town bridge and structures programs." },
      { title: "FY2027 Transportation Program", body: "The fiscal year 2027 Transportation Program was adopted through Act 168 (H.944), which the Governor signed on June 18, 2026. It authorizes about $149.8 million for paving and $84.9 million for state highway bridges. The Legislature's findings in the act note that federal funds make up more than half of Vermont's annual transportation budget." },
      { title: "Rail and Amtrak", body: "According to the December 2025 Vermont Rail Plan, Vermont has nearly 580 miles of active rail lines, just under 300 of them owned by the state, and is served by Amtrak's Vermonter and Ethan Allen Express. The Ethan Allen Express was extended from Rutland to Burlington in 2022 after a state program that included 67 miles of track improvements, 26 crossing projects and nine bridge projects. Act 168 provides about $60.3 million for the rail program in fiscal year 2027." },
      { title: "Working at VTrans", body: "VTrans positions are posted on the State of Vermont careers site at careers.vermont.gov. The agency's engineering recruiting page lists work areas including bridge engineering, roadway and pavement design, geotechnical engineering, materials, construction, railroad engineering, aviation and hydraulics." },
      { title: "Professional engineering licensure", body: "Professional engineers in Vermont are licensed by the Board of Professional Engineering. The standard route requires an ABET-accredited engineering degree, a passing FE exam, at least four years of progressive engineering experience and a passing exam on the principles and practice of engineering in the chosen discipline. Vermont law also sets a uniform endorsement process for professionals already licensed in another US jurisdiction." },
      { title: "Career context", body: "VTrans positions are filled through the State of Vermont's own application process, separately from JobFolder. Any JobFolder openings in Vermont appear on this page when they are available." },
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
    summary: "Engineering work in New Mexico centers on the New Mexico Department of Transportation (NMDOT), whose six district offices construct and maintain about 12,272 centerline miles of highway, alongside transit, aviation and the New Mexico Rail Runner Express commuter rail line.",
    sections: [
      { title: "NMDOT districts", body: "NMDOT's six districts oversee a contracted construction program run through 34 construction crews and 28 construction offices, and 82 maintenance patrol units carry out routine maintenance. The Bridge Bureau, headed by the State Bridge Engineer, designs, manages and inspects all NMDOT-owned bridges through its Bridge Design and Bridge Management sections, and supports a district bridge engineer in each of the six districts." },
      { title: "Statewide Transportation Improvement Program", body: "NMDOT's Statewide Transportation Improvement Program (STIP) is a six-year program of federally funded and regionally significant projects, including roads, bridges, bicycle and pedestrian facilities, and transit. The first four years hold projects with secured funding, and the last two focus on developing larger, long-term projects. In 2026 NMDOT took public comment on amendments to the federal fiscal year 2024–2029 STIP." },
      { title: "$1.5 billion highway bond program", body: "Legislation signed during the 2026 session authorized a $1.5 billion transportation bonding program for state highway projects. The June 2026 Series A sale provided about $220 million, including $125 million for the Border Connector in Doña Ana County, $74.8 million for the Nogal Canyon Bridge replacement in Socorro County and $19.6 million for an I-40 bridge replacement in McKinley County. A Series B sale of $130 million was slated for December 2026 for reconstruction of NM 434, US 64 and NM 14." },
      { title: "Rail Runner commuter rail", body: "The New Mexico Rail Runner Express, managed by the Rio Metro Regional Transit District, serves 15 stations along a 96.5-mile corridor between Belen and Santa Fe, through Valencia, Bernalillo, Sandoval and Santa Fe counties. Service began in 2006 and reached Santa Fe in December 2008." },
      { title: "Professional engineering licensure", body: "Practicing engineering in New Mexico requires a license from the New Mexico Board of Licensure for Professional Engineers & Professional Surveyors. Applicants by examination need an approved four-year degree, at least four years of internship experience, and passing scores on the fundamentals and principles and practice exams, while engineers licensed in another jurisdiction can apply by comity/endorsement, including an expedited path for applications supported by an NCEES Record." },
      { title: "Career context", body: "NMDOT posts openings by district on its Careers page, and applications go through the New Mexico State Personnel website, separately from JobFolder. Any JobFolder openings in New Mexico appear on this page when they are available." },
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
    summary: "Engineering work in Washington centers on the Washington State Department of Transportation (WSDOT), which operates and maintains 18,600 lane miles of state highways and nearly 3,300 bridge structures, runs the largest ferry system in the nation, operates several toll facilities and co-sponsors Amtrak Cascades passenger rail.",
    sections: [
      { title: "WSDOT regions", body: "WSDOT manages the state highway system through six regions: Eastern (Spokane), North Central (Wenatchee), Northwest (Shoreline), Olympic (Lacey), South Central (Union Gap) and Southwest (Vancouver). Most highway design, construction and maintenance work is organized through these regional offices." },
      { title: "Statewide Transportation Improvement Program", body: "Washington's 2026–2029 Statewide Transportation Improvement Program (STIP), approved in January 2026, includes approximately 1,100 state, local, tribal and public transportation projects using $5.3 billion in federal funds. The STIP covers highways, bridges, transit, rail and bicycle and pedestrian facilities." },
      { title: "Washington State Ferries", body: "WSDOT's ferry system moves 24.2 million passengers and 10 million vehicles a year. Its System Electrification Plan calls for up to 16 new hybrid-electric vessels and shore charging at up to 16 terminals by 2040; Eastern Shipbuilding Group began building the first of three new vessels in August 2026, and terminal electrification at Seattle and Bainbridge Island is anticipated to start construction in 2027." },
      { title: "Toll facilities and passenger rail", body: "WSDOT tolls the SR 520 bridge, the SR 99 tunnel, the Tacoma Narrows Bridge, the SR 509 Expressway and express toll lanes on I-405 and SR 167. Its Rail, Freight, and Ports Division sponsors Amtrak Cascades, a 467-mile corridor (300 miles in Washington) linking 18 cities between Vancouver, BC, Seattle, Portland and Eugene." },
      { title: "Professional engineering licensure", body: "Engineers in Washington are licensed by the Board of Registration for Professional Engineers and Land Surveyors. Licensure by examination requires passing the NCEES FE and PE exams and eight years of progressive engineering experience under a licensed PE, with board-approved education counting toward that total." },
      { title: "Career context", body: "WSDOT accepts job applications electronically through its careers webpage, where applicants can also sign up for job alerts. These positions are filled through WSDOT's own application process, separately from JobFolder. Any JobFolder openings in Washington appear on this page when they are available." },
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
    summary: "Engineering work in West Virginia centers on the West Virginia Department of Transportation (WVDOT) and its Division of Highways (DOH), which plans, engineers, builds and maintains a state-owned system of 34,959 miles of roads and serves all 55 counties through 10 highway districts.",
    sections: [
      { title: "Division of Highways", body: "The Division of Highways has more than 5,000 employees. As of December 31, 2025, WVDOT reported 34,959 miles of state-owned roads out of 39,129 miles of public roads statewide, including 555 miles of state-owned interstate, along with 7,276 bridges statewide." },
      { title: "Statewide Transportation Improvement Program", body: "WVDOT prepares a six-year Statewide Transportation Improvement Program (STIP) listing planned highway and multimodal investments funded with the revenue estimated to be available. The Draft 2027–2032 STIP was released for public comment in July 2026, with comments accepted through August 21, 2026." },
      { title: "Corridor H", body: "Corridor H is a four-lane highway across the state's eastern mountains, with about 112 miles open and a little less than 20 miles remaining. An 11-mile section from Kerens to Parsons opened on June 22, 2026, and in July 2026 the DOH awarded an $85.4 million contract for the first of four projects extending the corridor 6.8 miles from Wardensville to the Virginia state line, which is expected to open by late 2032; completion of the entire corridor is targeted for late 2034." },
      { title: "West Virginia Turnpike", body: "The West Virginia Parkways Authority operates the West Virginia Turnpike, an 88-mile toll road between Charleston and Princeton that carries I-77 and I-64 and crosses more than 100 bridges. WVDOT's Division of Multimodal Transportation Facilities separately oversees the state's aeronautics, port, public transit and rail sections." },
      { title: "Professional engineering licensure", body: "Engineers in West Virginia are licensed by the West Virginia State Board of Registration for Professional Engineers. Examination candidates must pass the NCEES FE and PE exams and obtain the required qualifying experience before applying, while engineers with an active PE license in another state apply by comity, typically supported by an NCEES Record." },
      { title: "Career context", body: "WVDOT lists its openings on its careers page on the state's governmentjobs.com site, and these positions are filled through WVDOT's own application process, separately from JobFolder. Any JobFolder openings in West Virginia appear on this page when they are available." },
    ],
  },
  wisconsin: {
    summary: "Engineering work in Wisconsin centers on the Wisconsin Department of Transportation (WisDOT), which administers and maintains the 11,743-mile state highway system and its bridges through five regions. WisDOT also supports passenger rail and commercial harbors on the Great Lakes and Mississippi River.",
    sections: [
      { title: "Highways and structures", body: "WisDOT's 2025–2030 Six Year Highway Improvement Program describes a state highway system of 878 miles of Interstate freeways and 10,865 miles of state and US-marked highways, out of 115,930 miles of public roads statewide. WisDOT's 2023–2032 Transportation Asset Management Plan counts 5,315 bridges on the state trunk highway system. Highway work is delivered through five regions: North Central, Northeast, Northwest, Southeast and Southwest." },
      { title: "Six Year Highway Improvement Program", body: "The State Highway Rehabilitation subprogram funds resurfacing, reconditioning and reconstruction of existing roads, replacement and major repair of non-Interstate bridges, and rehabilitation of the 1,588-mile Corridors 2030 Backbone System of freeways and expressways. The Major Highway Development subprogram covers WisDOT's largest projects, which the Transportation Projects Commission must approve for environmental study before recommending them to the Governor and Legislature." },
      { title: "Passenger rail", body: "Wisconsin is served by Amtrak's Hiawatha corridor service between Chicago and Milwaukee, by the Borealis between the Twin Cities and Chicago via Milwaukee, and by the long-distance Empire Builder. Stations in the state include La Crosse, Tomah, Wisconsin Dells, Portage, Columbus, Milwaukee Intermodal Station, Milwaukee Airport Rail Station and Sturtevant." },
      { title: "Harbor Assistance Program", body: "WisDOT administers the Harbor Assistance Program, which the Legislature created in 1979 to help harbor communities along the Great Lakes and Mississippi River maintain and improve waterborne commerce. WisDOT lists 29 ports in the state as potentially eligible for funding." },
      { title: "Professional engineering licensure", body: "Professional engineers in Wisconsin are licensed through the state's Department of Safety and Professional Services (DSPS). New applicants qualify by examination, usually as an Engineer in Training and then as a PE, and engineers who hold a similar license in another state can apply by reciprocity, including through an NCEES Record." },
      { title: "Career context", body: "WisDOT hires civil and structural engineers at entry, senior and advanced levels, offers internships and student co-ops, and posts openings on the State of Wisconsin employment site, wisc.jobs. That hiring is separate from JobFolder. Any JobFolder openings in Wisconsin appear on this page when they are available." },
    ],
  },
  wyoming: {
    summary: "Engineering work in Wyoming centers on the Wyoming Department of Transportation (WYDOT), which reported an inventory of about 6,700 centerline miles and 16,584 lane miles of highway and 1,977 bridges and tunnels in 2025, and also inspects about 850 local bridges.",
    sections: [
      { title: "WYDOT organization", body: "WYDOT delivers highway work through five field districts, supported by headquarters programs including bridge, materials, geology, planning, right-of-way, highway development and traffic design and operations. Its inventory also includes about 42,200 culverts, 800 miles of guardrail and 12,000 miles of fence." },
      { title: "State Transportation Improvement Program", body: "WYDOT's State Transportation Improvement Program (STIP) is a six-year, fiscally constrained program approved by the Wyoming Transportation Commission. As reported to the Legislature in May 2025, the 2025–2030 STIP contained approximately 500 projects at a cost of nearly $2.8 billion, including highway, bridge, planning, research, aeronautics and transit projects." },
      { title: "FY2025 construction program", body: "For FY2025, WYDOT planned to let 101 road construction projects with an estimated value of $401.6 million, covering about 480 miles of pavement work, 21 on-system bridge replacements and 50 on-system bridge rehabilitations. Larger projects included I-80 work between Rock Springs and Rawlins ($30 million) and between Cheyenne and Pine Bluffs ($26.6 million), I-90 from Ranchester to the Montana state line ($34 million) and a US 189 wildlife crossing south of Kemmerer (estimated $31 million)." },
      { title: "Aeronautics", body: "WYDOT's program also covers airports: it planned 30 airport improvement projects totaling nearly $59 million in FY2025." },
      { title: "Professional engineering licensure", body: "Engineers in Wyoming are licensed by the Wyoming Board of Professional Engineers and Professional Land Surveyors. Licensure by examination requires passing the NCEES FE and PE exams and an ABET-EAC accredited degree or equivalent education, while engineers licensed elsewhere can apply by comity, which also requires passing a written exam on professional ethics and Wyoming licensing laws." },
      { title: "Career context", body: "WYDOT positions are filled through the state's own application process, separately from JobFolder. Any JobFolder openings in Wyoming appear on this page when they are available." },
    ],
  },
  texas: {
    summary: "Engineering work in Texas centers on the Texas Department of Transportation (TxDOT). Its 25 districts oversee the construction and maintenance of a state highway system of about 73,000 centerline miles, and its Maritime Division sponsors the Texas portion of the Gulf Intracoastal Waterway.",
    sections: [
      { title: "TxDOT districts and highway system", body: "TxDOT's 25 districts, from Amarillo and El Paso to Houston and Pharr, oversee construction and maintenance of the state highways in their areas. TxDOT's 2025 Roadway Inventory Report counts about 73,080 centerline miles and 184,371 lane miles of on-system highway mainlanes, plus about 17,100 lane miles of on-system frontage roads." },
      { title: "Unified Transportation Program", body: "TxDOT's 10-year Unified Transportation Program (UTP) guides project development statewide. The 2027 UTP, approved by the Texas Transportation Commission in August 2026, totals about $138 billion: $95 billion for projects and $43 billion for development and routine maintenance. The plan increases funding for Texas Clear Lanes congestion-relief projects and for rural corridors." },
      { title: "Ports and the Gulf Intracoastal Waterway", body: "TxDOT's Maritime Division serves as the state's non-federal sponsor of the Texas portion of the Gulf Intracoastal Waterway (GIWW-T), working with the U.S. Army Corps of Engineers, including securing property for dredged-material placement areas. TxDOT describes the GIWW-T as a 379-mile barge channel along the Texas coast that links the state's 23 seaports." },
      { title: "Engineering Assistant Career Development Program", body: "TxDOT's Engineering Assistant Career Development Program is a four-year program for early-career engineers that combines sponsored training, exam preparation and rotations through design, construction and maintenance. TxDOT reported in 2024 that all 25 districts and five divisions had participants, with 472 active engineering assistants statewide." },
      { title: "Professional engineering licensure", body: "Engineers in Texas are licensed by the Texas Board of Professional Engineers and Land Surveyors (TBPELS). Applicants with an EAC/ABET-accredited engineering degree need at least four years of engineering experience (eight with a non-accredited degree). They must pass the open-book Texas Ethics of Engineering exam, pass or qualify for waivers of the FE and PE exams, and provide three references from licensed PEs, or five when requesting an exam waiver." },
      { title: "Career context", body: "TxDOT posts its openings, including engineering positions and student internships, on its own careers portal, and fills them through its own process, separately from JobFolder. Any JobFolder openings in Texas appear on this page when they are available." },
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
  arkansas: {
    summary: "Engineering work in Arkansas centers on the Arkansas Department of Transportation (ARDOT), which maintains about 16,349 miles of state highways, the 12th-largest state highway system in the nation, and 7,359 bridges through ten districts. ARDOT also operates a lake ferry, and Amtrak's Texas Eagle crosses the state.",
    sections: [
      { title: "ARDOT and the state highway system", body: "ARDOT works under the five-member Arkansas State Highway Commission and divides the state into ten districts. Its 2025 fact sheet counts 16,349 miles of state highways out of 99,201 public road miles statewide, with state highways carrying 72 percent of vehicle miles traveled." },
      { title: "Statewide Transportation Improvement Program", body: "ARDOT updates its four-year Statewide Transportation Improvement Program (STIP) every two years, with input from its ten districts, the state's eight metropolitan planning organizations and local governments. According to ARDOT, the 2025–2028 STIP includes 743 projects that will improve more than 4,500 miles of highway and 212 bridges, for a total of about $5 billion. A draft 2027–2030 STIP was released for public comment in June 2026." },
      { title: "Highway funding", body: "ARDOT estimates it receives about $843 million a year in federal highway funds, averaged over federal fiscal years 2027–2028. State highway revenue of about $1.3 billion a year comes from motor fuel taxes, vehicle registration fees, a half-cent sales tax, natural gas tax and casino revenue, and about $375 million of it is allocated to cities, counties and other agencies." },
      { title: "Passenger rail and the Peel Ferry", body: "Amtrak's Texas Eagle, which runs between Chicago and San Antonio, stops at six Arkansas stations: Walnut Ridge, Little Rock, Malvern, Arkadelphia, Hope and Texarkana. ARDOT also owns and operates the Peel Ferry, which carries Highway 125 across Bull Shoals Lake in its District 9." },
      { title: "Professional engineering licensure", body: "Engineers in Arkansas are licensed by the State Board of Licensure for Professional Engineers and Professional Surveyors, part of the Arkansas Department of Labor and Licensing. Original PE licensure requires an EAC/ABET-accredited or equivalent engineering degree, passing the FE exam, admission to or passage of the PE exam, and four years of experience after graduation. Engineers licensed in another state can apply by comity if they met the Arkansas requirements in effect when they were first licensed." },
      { title: "Career context", body: "ARDOT fills positions through its own online career portal and notes that entry-level civil engineering positions may be available to applicants with a BSCE. This hiring is separate from JobFolder. Any JobFolder openings in Arkansas appear on this page when they are available." },
    ],
  },
};

export function getStateGuide(slug: string) {
  return stateGuides[slug];
}
