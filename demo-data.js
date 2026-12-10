// Real Gemini output, generated 2026-12-10 with gemini-flash-lite-latest. Inputs are the demo examples in this file.
// Each entry has an `input` (what the form gets filled with), the `model` that answered, and a `result`
// shaped exactly like the live Gemini JSON (icp_summary, start_here, plays[]), passed through the app's normalizer.

window.DEMO_DATA = [
  {
    "id": "restaurants",
    "label": "Payroll for restaurants",
    "emoji": "🍝",
    "model": "gemini-flash-lite-latest",
    "input": {
      "product": "All-in-one payroll and tip-management software built for restaurants (tip pooling, tip-out reports, POS hour sync).",
      "icp": "Independent restaurants with 1-3 locations and 15-60 employees. Buyer is the owner or general manager.",
      "deal": "$150-$400 per location per month",
      "tried": "Cold calling restaurants pulled from Google Maps and generic LinkedIn messages to owners."
    },
    "result": {
      "icp_summary": "Independent restaurants with 1 to 3 locations and 15 to 60 employees needing streamlined tip management and payroll.",
      "start_here": {
        "play_index": 0,
        "reasoning": "Job postings for front-of-house managers represent an active operational transition where tip-handling procedures are heavily scrutinized."
      },
      "plays": [
        {
          "name": "The Shift Supervisor Hiring Wave",
          "signal": "An independent restaurant is actively hiring front-of-house shift supervisors or floor managers on job boards.",
          "why_it_works": "New floor managers take over daily tip pooling, tip-out reports, and end-of-night cash management, instantly feeling the administrative friction of manual systems.",
          "where": [
            "Indeed job board restaurant searches",
            "Poached Jobs local listings",
            "Glassdoor local open roles",
            "Company careers pages via Google site searches"
          ],
          "steps": [
            "Monitor local job boards weekly for restaurant shift supervisor or front-of-house manager openings.",
            "Verify the restaurant fits the independent 1 to 3 location profile using Google Maps.",
            "Find the owner or general manager on the restaurant's public website contact page.",
            "Send a short, relevant message mentioning their open role and daily cash administration."
          ],
          "message": "Hi [Name], noticed [Company] is hiring a new floor supervisor to handle shifts. When new managers step in, nightly tip-out reports and hour syncs with your POS usually become an immediate headache. Does handling tip pooling eat up a lot of your managers' time right now?",
          "next_step": "When they confirm administrative hours are high, offer a quick screen share demonstrating how your POS hour sync and tip-out reports automate the process.",
          "effort": 2,
          "payoff": 4,
          "why_reps_miss": "Reps usually look for owner titles on LinkedIn rather than watching entry-level management hiring trends that reveal internal operational strain."
        },
        {
          "name": "Liquor License Ownership Transfers",
          "signal": "A public state liquor control board database shows a recent change in restaurant license ownership or trade name.",
          "why_it_works": "New operators must re-establish payroll and tip distribution on day one, making them highly receptive to setting up streamlined tech stacks early.",
          "where": [
            "State Alcoholic Beverage Control (ABC) board public license transfer databases",
            "County clerk business license filings",
            "Local municipal business journal records",
            "Secretary of State new entity filings"
          ],
          "steps": [
            "Pull monthly public records of liquor license transfers or new entity registrations for your target region.",
            "Cross-reference the business name with Google Maps to confirm it is an independent restaurant.",
            "Look up the business name on its official website to find the managing member or owner's email address.",
            "Reach out referencing the recent license update and ask about their setup."
          ],
          "message": "Hi [Name], saw public records indicating you recently took over operations at [Company]. Setting up payroll and tip distribution from scratch is always a heavy lift. Are you keeping tip pooling simple or using a software setup for it?",
          "next_step": "If they are still figuring out their operational setup, propose a brief 10-minute walkthrough of your tip-management software.",
          "effort": 4,
          "payoff": 5,
          "why_reps_miss": "Most sales software cannot ingest government filings, so reps rely solely on social media instead of public administrative records."
        },
        {
          "name": "The POS Migration Trail",
          "signal": "A restaurant announces or displays a new point-of-sale terminal brand on their public social channels or website.",
          "why_it_works": "Changing POS hardware forces a complete overhaul of how hours and tips are tracked, creating an ideal window to introduce integrated software.",
          "where": [
            "Restaurant Instagram and Facebook announcement posts",
            "Website footer technology badges",
            "Local food blogger restaurant review photos",
            "BuiltWith technology lookup for restaurant domains"
          ],
          "steps": [
            "Track local restaurant social feeds and review photos for new terminal installations.",
            "Check the restaurant's official website to confirm independent ownership.",
            "Find the general manager's contact details on the restaurant's team page.",
            "Send an outreach note asking how the hardware transition went with hourly syncs."
          ],
          "message": "Hi [Name], noticed on your page that [Company] recently updated point-of-sale hardware. Transitioning registers often messes with hourly data syncs and tip-out calculations. How is the new system handling your end-of-shift reporting so far?",
          "next_step": "If they mention friction with the new system's reporting, schedule a call to show how your software integrates directly with their POS.",
          "effort": 3,
          "payoff": 4,
          "why_reps_miss": "Reps look for static lists rather than monitoring ephemeral social media announcements and hardware updates."
        },
        {
          "name": "Outdoor Seating Permit Filings",
          "signal": "A local municipal government issues a seasonal sidewalk café or outdoor dining expansion permit to a restaurant.",
          "why_it_works": "Expanding seating capacity means adding staff and scaling shift complexity, making manual tip pooling unmanageable.",
          "where": [
            "City council public meeting minutes",
            "Municipal department of transportation sidewalk café permit logs",
            "Local zoning board public hearing notices",
            "City business portal announcements"
          ],
          "steps": [
            "Scan local government portal filings for newly approved outdoor dining or patio permits.",
            "Verify the restaurant has 1 to 3 locations via their public website.",
            "Locate the owner or general manager's email on the restaurant contact page.",
            "Reach out regarding the patio expansion and staffing adjustments."
          ],
          "message": "Hi [Name], congratulations on the approved patio expansion for [Company]. Adding seasonal floor space usually means ramping up headcount and dealing with complex tip-out sheets. How are you planning to manage tip pooling for the expanded floor?",
          "next_step": "Offer a quick demo showing how easy it is to scale tip distribution as headcount grows.",
          "effort": 3,
          "payoff": 3,
          "why_reps_miss": "Municipal permit logs require manual searching or custom alerts that typical sales teams never configure."
        },
        {
          "name": "Local Restaurant Association Directory",
          "signal": "An independent restaurant joins a regional chapter of a state hospitality or restaurant association.",
          "why_it_works": "New association members are actively investing in business improvement and are open to peer-recommended operational tools.",
          "where": [
            "State restaurant association new member welcome directories",
            "Hospitality alliance sponsor pages",
            "Local restaurant guild member lists",
            "Annual culinary association program books"
          ],
          "steps": [
            "Review new member spotlights published by regional restaurant associations.",
            "Cross-reference the business size against independent 1 to 3 location criteria.",
            "Find the primary contact listed in the association directory or company website.",
            "Send a warm introductory message referencing the association membership."
          ],
          "message": "Hi [Name], saw that [Company] recently joined the regional restaurant association directory. As you look at ways to streamline operations this year, how much time does your team spend compiling tip reports each week?",
          "next_step": "Use their answer to transition into a discussion about automating tip-out reports and payroll synchronization.",
          "effort": 2,
          "payoff": 3,
          "why_reps_miss": "Association directories are viewed as static networking lists rather than active directories of buyers looking to optimize operations."
        },
        {
          "name": "The Website Footer Update",
          "signal": "A restaurant updates its website copyright year or redesigns its digital ordering provider badge.",
          "why_it_works": "A digital refresh indicates a renewed focus on back-office efficiency and modernizing legacy administrative workflows.",
          "where": [
            "Restaurant company website footers",
            "Wayback Machine domain history checks",
            "Local web design agency portfolio showcases",
            "Online ordering portal vendor tags"
          ],
          "steps": [
            "Identify independent restaurants that recently updated their web presence or ordering tools.",
            "Confirm the establishment operates between 1 and 3 locations.",
            "Retrieve the owner or general manager's contact info from the contact page.",
            "Reach out to inquire about their back-office tech stack."
          ],
          "message": "Hi [Name], noticed [Company] recently updated its online ordering setup. While you are modernizing your digital tools, have you looked at updating how your hours and tips sync together?",
          "next_step": "If they show interest in modernizing back-office tasks, schedule a brief software demonstration.",
          "effort": 3,
          "payoff": 2,
          "why_reps_miss": "Monitoring website footer updates requires meticulous tracking that outbound teams rarely prioritize over cold calling."
        }
      ]
    }
  },
  {
    "id": "lawfirms",
    "label": "Cyber training for law firms",
    "emoji": "⚖️",
    "model": "gemini-flash-lite-latest",
    "input": {
      "product": "Security awareness and phishing-simulation training built for law firms, including CLE-eligible courses on cybersecurity and client confidentiality.",
      "icp": "Mid-size law firms (50-500 employees). Buyers: CIO / IT Director, Director of Information Security, COO or Executive Director, and the managing partner for sign-off.",
      "deal": "$8,000-$40,000 per year",
      "tried": "Emailing managing partners directly and a booth at a state bar conference."
    },
    "result": {
      "icp_summary": "Mid-size law firms between 50 and 500 employees looking to manage security awareness and client confidentiality obligations.",
      "start_here": {
        "play_index": 0,
        "reasoning": "Targeting new IT Director and COO hires provides a fresh decision-maker who is actively auditing current vendors and looking for ways to protect client data without adding administrative burden."
      },
      "plays": [
        {
          "name": "New IT Leadership Arrival",
          "signal": "A mid-size law firm appoints a new Director of Information Security or CIO.",
          "why_it_works": "New technology leaders evaluate existing security tooling within their first ninety days and are eager to implement programs that demonstrate value to the managing partners.",
          "where": [
            "LinkedIn company employee updates filtered by title",
            "Law firm press release and news pages",
            "State bar association membership directory announcements"
          ],
          "steps": [
            "Filter LinkedIn company pages for mid-size law firms that recently added a new CIO or IT Director.",
            "Verify the firm size falls between 50 and 500 employees via the firm website or LinkedIn profile.",
            "Locate the firm's main contact page for official communications.",
            "Send a short introductory message referencing their recent transition."
          ],
          "message": "Hi [Name], saw you recently stepped in to lead IT at [Company]. While you are reviewing the security stack, I wanted to share that we build security awareness training specifically for law firms, complete with CLE credits for client confidentiality courses. Would you be open to a brief look at how we handle lawyer training?",
          "next_step": "If they reply positively, offer a 15-minute screen share focusing on how the platform reduces administrative overhead for staff and attorneys alike.",
          "effort": 2,
          "payoff": 4,
          "why_reps_miss": "Most reps wait for inbound inquiries instead of tracking leadership transitions during the critical first-month evaluation window."
        },
        {
          "name": "Lateral Partner Group Moves",
          "signal": "A law firm announces the onboarding of a new lateral partner or a team of attorneys from another firm.",
          "why_it_works": "Integrating incoming lawyers requires onboarding them onto firm networks and maintaining strict client confidentiality standards across multiple new endpoints.",
          "where": [
            "Law360 personnel moves section",
            "Above the Law firm news",
            "Firm website news and announcements page"
          ],
          "steps": [
            "Monitor legal industry publications for announcements of lateral partner group additions to mid-size firms.",
            "Check the hiring firm's headcount to ensure it matches the 50-500 employee target.",
            "Identify the firm COO or Executive Director responsible for operational onboarding.",
            "Reach out referencing the recent growth and the onboarding security checklist."
          ],
          "message": "Hi [Name], congratulations on the recent additions to the team at [Company]. As you onboard new attorneys and their staff, keeping security training consistent across new users can get tricky. We provide phishing simulations and CLE courses built for law firms. Is that an area you are reviewing right now?",
          "next_step": "Propose a quick call to discuss how automated onboarding modules fit into their current administrative workflow.",
          "effort": 3,
          "payoff": 4,
          "why_reps_miss": "Reps view lateral moves strictly as a PR event rather than an operational trigger that strains internal IT and administrative resources."
        },
        {
          "name": "State Bar Annual CLE Deadlines",
          "signal": "The approach of mandatory state bar continuing legal education reporting deadlines.",
          "why_it_works": "Lawyers constantly look for efficient ways to fulfill ethics and technology CLE requirements before the reporting window closes.",
          "where": [
            "State bar association websites listing CLE reporting periods",
            "Legal association event calendars"
          ],
          "steps": [
            "Identify states where annual or multi-year CLE reporting deadlines fall in the upcoming quarter.",
            "Cross-reference firms headquartered in those jurisdictions with a headcount between 50 and 500.",
            "Target the firm's Managing Partner or Director of Professional Development.",
            "Send a message highlighting the dual benefit of security training and CLE credit fulfillment."
          ],
          "message": "Hi [Name], with the upcoming CLE reporting deadline approaching for [Company], attorneys often look for efficient ways to knock out ethics and technology credits. Our security awareness courses are CLE-eligible and double as firm training. Would it be helpful to see our course catalog?",
          "next_step": "Send the course catalog and offer a preview link for the firm's training coordinator.",
          "effort": 2,
          "payoff": 3,
          "why_reps_miss": "Sales teams treat CLE compliance as a consumer sale for individual lawyers rather than an institutional perk for mid-size firm leadership."
        },
        {
          "name": "Office Expansion and New Branch Openings",
          "signal": "A mid-size law firm opens a new physical branch office in another city or state.",
          "why_it_works": "Geographic expansion creates distributed network access points and increases the attack surface, prompting operations teams to tighten remote security protocols.",
          "where": [
            "Local business journals and legal trade publications",
            "Firm website 'Locations' or 'News' pages",
            "Google search: site:lawfirmwebsite.com/news 'new office'"
          ],
          "steps": [
            "Search for regional legal news regarding new office openings for mid-size firms.",
            "Confirm the firm size is within the 50-500 employee bracket.",
            "Identify the Chief Operating Officer or IT Director via the firm's leadership directory.",
            "Reach out to discuss securing distributed endpoints and remote staff."
          ],
          "message": "Hi [Name], saw [Company] is expanding with a new office location. Managing security awareness across multiple offices brings unique communication hurdles. We specialize in phishing-simulation training built specifically for law firms. Open to seeing a quick demo?",
          "next_step": "Book a 15-minute meeting to discuss multi-office deployment and tracking.",
          "effort": 3,
          "payoff": 3,
          "why_reps_miss": "Reps focus entirely on technology keywords instead of physical business growth indicators like real estate expansion."
        },
        {
          "name": "Legal Tech Stack Job Postings",
          "signal": "A law firm posts a job opening for an Information Security Manager or Compliance Officer.",
          "why_it_works": "A newly created security role means budget has been allocated to protect firm data, and the incoming person will immediately look for turnkey employee training solutions.",
          "where": [
            "Indeed and LinkedIn Job search: 'law firm' AND ('information security' OR 'compliance') AND ('manager' OR 'director')",
            "Law firm careers pages"
          ],
          "steps": [
            "Monitor job boards daily for security and compliance roles posted by mid-size law firms.",
            "Verify the firm size meets the 50-500 employee criteria.",
            "Identify the hiring manager or COO listed on the job posting or firm directory.",
            "Reach out to offer support for the new hire's security awareness mandate."
          ],
          "message": "Hi [Name], noticed [Company] is currently hiring for a security role. When that new team member starts, they will likely audit your phishing simulation training. We provide law firm-specific training with CLE credits. Worth a brief chat before they start?",
          "next_step": "Share overview materials that the hiring manager can hand directly to the new security leader.",
          "effort": 2,
          "payoff": 5,
          "why_reps_miss": "Reps wait until the job is filled, missing the window when leadership is actively scoping out vendors to support the new role."
        },
        {
          "name": "Bar Association Conference Presenters",
          "signal": "Attorneys or IT leaders from mid-size law firms speaking on panels about ethics, risk management, or legal technology.",
          "why_it_works": "Thought leaders speaking on risk management are acutely aware of employee vulnerability and are receptive to specialized training solutions.",
          "where": [
            "State and national bar association conference speaker lists (e.g. ABA TECHSHOW, state bar CLE events)",
            "Legal conference agendas"
          ],
          "steps": [
            "Review speaker rosters for upcoming legal technology and bar association conferences.",
            "Filter for partners, COOs, or IT directors speaking on cybersecurity, ethics, or firm management from 50-500 person firms.",
            "Check their firm profile to ensure it fits the ICP.",
            "Reference their speaking session in a direct outreach message."
          ],
          "message": "Hi [Name], caught your session at the recent conference regarding firm risk management. Since you deal directly with these challenges at [Company], I thought you might appreciate our security awareness platform built exclusively for law firms, complete with CLE ethics courses. Do you have five minutes to connect?",
          "next_step": "Reference their specific talk track in the meeting to align the product features with their stated philosophy on risk.",
          "effort": 3,
          "payoff": 4,
          "why_reps_miss": "Reps attend conferences to work booths instead of reviewing speaker lists beforehand to start targeted conversations with influential practitioners."
        },
        {
          "name": "Law Firm Mergers",
          "signal": "Two regional law firms announce plans to combine practices into a single entity.",
          "why_it_works": "Merging two distinct employee bases requires standardizing security protocols and training programs across all personnel immediately.",
          "where": [
            "Law.com merger and acquisition trackers",
            "Regional business journal legal columns"
          ],
          "steps": [
            "Track firm merger announcements involving mid-size practices.",
            "Verify the combined headcount falls into the 50-500 employee range.",
            "Identify the Managing Partner or COO leading the integration committee.",
            "Reach out to offer a standardized training solution for the merged workforce."
          ],
          "message": "Hi [Name], congratulations on the announced combination involving [Company]. Merging two teams makes standardizing security awareness training a major project. We offer phishing simulations and CLE-eligible courses built for law firms. Open to exploring how we simplify training integration?",
          "next_step": "Schedule a scoping call with the operations lead handling the technology and training merger milestones.",
          "effort": 4,
          "payoff": 5,
          "why_reps_miss": "Reps assume mergers are too chaotic for software sales, ignoring the immediate need for unified operational tools during the transition."
        }
      ]
    }
  },
  {
    "id": "cleaning",
    "label": "Cleaning for medical offices",
    "emoji": "🧼",
    "model": "gemini-flash-lite-latest",
    "input": {
      "product": "Commercial cleaning for medical and dental offices, with infection-control trained crews, after-hours service and documented cleaning logs.",
      "icp": "Independent and small-group medical and dental practices (1-10 locations), plus property managers of medical office buildings. Buyers: practice owner, office manager, or property manager.",
      "deal": "$1,500-$6,000 per site per month",
      "tried": "Door-knocking office parks and running Google Ads."
    },
    "result": {
      "icp_summary": "Independent and small-group medical and dental practices plus medical office building property managers.",
      "start_here": {
        "play_index": 0,
        "reasoning": "New medical practice licenses are public record, easy to verify, and represent an immediate need for infection-control cleaning before opening their doors."
      },
      "plays": [
        {
          "name": "New Practice State Licensing",
          "signal": "A medical or dental practice has just been issued a new state medical board or health department license.",
          "why_it_works": "New practices must set up facility operations and sanitation standards before treating patients, making them active buyers of janitorial services.",
          "where": [
            "State Department of Health professional licensing databases",
            "State Dental Board public registry of new permits",
            "Secretary of State new business filings"
          ],
          "steps": [
            "Monitor weekly state health board or dental board public registry updates for newly issued facility licenses.",
            "Cross-reference the practice name with their public website to confirm physical location details.",
            "Locate the practice owner or office manager via the company's public website staff directory.",
            "Send a direct outreach message referencing their new facility license."
          ],
          "message": "Hi [Name], I noticed [Company] recently received its new health facility license from the state board. As you get the space ready for patients, are you currently evaluating after-hours cleaning crews with infection-control training? We provide specialized janitorial services with documented logs for medical offices. Would it make sense to share a quick pricing overview?",
          "next_step": "If they reply, ask about their target opening date or current cleaning arrangements, then offer a brief phone consultation to discuss a custom quote.",
          "effort": 2,
          "payoff": 4,
          "why_reps_miss": "Most reps wait until a physical office is open and already using a competitor rather than tracking early licensing paperwork."
        },
        {
          "name": "Medical Building Tenancy Filings",
          "signal": "A property manager of a medical office building files a new commercial lease or tenant build-out permit.",
          "why_it_works": "Property managers oversee common areas and often influence or require standardized cleaning protocols across new tenant suites in medical buildings.",
          "where": [
            "Local municipal building department commercial permit portals",
            "Commercial real estate broker announcements",
            "Medical office building directory updates"
          ],
          "steps": [
            "Search municipal building permit databases for commercial tenant alterations in medical office buildings.",
            "Identify the property management company overseeing the building.",
            "Find the property manager's contact details on the management firm's official website.",
            "Reach out with a proposal tailored to medical office building cleaning standards."
          ],
          "message": "Hi [Name], I saw records for recent tenant build-outs at your medical office building. Property managers often need reliable after-hours crews to keep common areas and specialized suites clean for incoming medical tenants. We provide infection-control trained cleaning with documented logs. Are you currently reviewing cleaning vendors for the property?",
          "next_step": "Propose a quick walk-through of the property to provide a comprehensive cleaning proposal.",
          "effort": 3,
          "payoff": 5,
          "why_reps_miss": "Sales reps focus exclusively on tenants and overlook the property managers who control entire medical buildings."
        },
        {
          "name": "Administrative Hiring Signals",
          "signal": "A medical or dental practice posts a job opening for an Office Manager or Practice Administrator.",
          "why_it_works": "New office managers are frequently tasked by practice owners with auditing existing vendor contracts, including janitorial services, to find better reliability.",
          "where": [
            "Indeed employer search queries for medical office manager",
            "LinkedIn job search filtered by healthcare services and administrative titles",
            "ZipRecruiter local healthcare administration postings"
          ],
          "steps": [
            "Search job boards for newly posted office manager or practice administrator roles at local medical practices.",
            "Check the practice's official website to confirm their current location footprint.",
            "Identify the practice owner or lead physician from the website team page.",
            "Reach out to introduce your cleaning services right as the new administrative workflow is being established."
          ],
          "message": "Hi [Name], I noticed [Company] is currently hiring a new office manager. During operational transitions, administrative teams often look at updating vendor contracts like cleaning services. We provide after-hours cleaning with infection-control trained crews and documented logs for medical offices. Would you be open to reviewing our service overview?",
          "next_step": "Offer to send a digital information packet and check back once their administrative hire is settled in.",
          "effort": 2,
          "payoff": 3,
          "why_reps_miss": "Reps view job postings as a sign of internal chaos rather than an operational window to introduce vendor alternatives."
        },
        {
          "name": "Practice Expansion Footprint",
          "signal": "An existing medical or dental practice announces the opening of a secondary physical location or suite.",
          "why_it_works": "Scaling from one office to multiple locations strains current informal cleaning setups, forcing practices to find professional multi-site vendors.",
          "where": [
            "Google News searches for local dental practice expansions",
            "Local business journal healthcare columns",
            "Practice website news or blog announcements"
          ],
          "steps": [
            "Set up news alerts for local dental and medical practice expansions.",
            "Verify the new site address and contact details on the practice website.",
            "Locate the practice owner or operations director.",
            "Initiate contact highlighting multi-site cleaning consistency and documented logs."
          ],
          "message": "Hi [Name], congratulations on the expansion of [Company] to your new location. Managing multiple sites makes reliable vendor oversight tough. We handle after-hours cleaning with infection-control trained crews and documented cleaning logs across medical offices. Are you setting up cleaning services for the new space yet?",
          "next_step": "Schedule a call to discuss pricing for both the existing and new locations.",
          "effort": 3,
          "payoff": 4,
          "why_reps_miss": "Most reps treat expanded practices the same as single-location micro-businesses and miss the operational shift."
        },
        {
          "name": "Medical Association Directory Updates",
          "signal": "A practice updates its listing in a regional dental society or medical association directory with new partner additions.",
          "why_it_works": "Directory updates often signal ownership changes, newly added partners, or restructured practice groups that are re-evaluating operational overhead.",
          "where": [
            "State Dental Association member directory updates",
            "County Medical Society member rosters",
            "Local healthcare coalition membership lists"
          ],
          "steps": [
            "Review quarterly updates on regional medical and dental association directories.",
            "Note practices that have added partners or changed primary contact names.",
            "Verify contact details on the practice's public website.",
            "Send a targeted outreach message acknowledging the practice update."
          ],
          "message": "Hi [Name], I saw the recent update regarding the team structure at [Company] in the regional dental association directory. As your practice evolves, operational vendors often come up for review. We provide infection-control trained cleaning with documented logs for medical offices. Would you be open to a brief introductory chat?",
          "next_step": "Ask if they are satisfied with their current vendor or if they are benchmarking new options.",
          "effort": 3,
          "payoff": 3,
          "why_reps_miss": "Association directories are viewed as static networking lists rather than dynamic sources of organizational change."
        },
        {
          "name": "Commercial Real Estate Listings",
          "signal": "A medical office building property manager lists newly vacant medical suites available for lease.",
          "why_it_works": "Property managers need pristine, ready-to-show common areas and vacant model suites to attract high-paying medical and dental tenants.",
          "where": [
            "LoopNet commercial real estate listings for medical office buildings",
            "Local commercial brokerage availability reports",
            "Property management company leasing pages"
          ],
          "steps": [
            "Search LoopNet for medical office building suite vacancies in your target territory.",
            "Identify the listing agent or property management firm.",
            "Find the property manager's contact details on their company website.",
            "Reach out offering specialized cleaning support for building common areas and vacant medical suites."
          ],
          "message": "Hi [Name], I noticed several medical suites listed as available for lease at your property. Showing clean, pristine spaces is vital for prospective medical tenants. We provide after-hours cleaning and infection-control trained crews for medical office buildings. Are you currently evaluating cleaning partners for the property's common areas or vacant suites?",
          "next_step": "Propose a quick meeting to review property specs and provide a competitive building cleaning proposal.",
          "effort": 2,
          "payoff": 4,
          "why_reps_miss": "Reps target the medical tenants inside the building instead of the property managers who oversee the whole facility."
        }
      ]
    }
  }
];
