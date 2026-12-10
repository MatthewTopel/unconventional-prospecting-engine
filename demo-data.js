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
      "icp_summary": "Independent restaurants with 1-3 locations and 15-60 employees, where the owner or general manager handles operations and payroll.",
      "start_here": {
        "play_index": 0,
        "reasoning": "Job postings for front-of-house managers or bookkeepers explicitly indicate administrative pain and internal hours being wasted on manual math, making them highly receptive to software that automates the process."
      },
      "plays": [
        {
          "name": "The Hiring Shift Manager Play",
          "signal": "Restaurants posting jobs for General Managers, Front-of-House Managers, or Shift Supervisors where the listing mentions 'cash handling', 'daily closeout', or 'payroll administration'.",
          "why_it_works": "When a restaurant hires or replaces management, administrative routines are heavily scrutinized, and the new hire is usually tasked with finding faster ways to handle closing shifts and tip distributions.",
          "where": [
            "Indeed (query: site:indeed.com restaurant manager 'payroll' OR 'tips')",
            "Poached Jobs (poachedjobs.com - restaurant specific job board)",
            "Glassdoor Job Openings",
            "Local restaurant career pages found via Google Maps"
          ],
          "steps": [
            "Filter job boards weekly for open FOH manager or GM roles in your target geographic area.",
            "Check the job description to ensure administrative tasks like tip pooling or payroll are explicitly listed.",
            "Find the restaurant owner or managing partner on LinkedIn using the company name from the job post.",
            "Send a short, non-salesy message tying the hiring process to administrative ease for their new hire."
          ],
          "message": "Hi [Name], saw you're expanding the team and hiring a new FOH manager at [Company]. Usually, onboarding new managers means spending hours training them on messy manual tip-out math and payroll syncing. We built an automated tip-management tool that plugs right into your POS so new managers skip the spreadsheet headache entirely. Worth a quick look next Tuesday?",
          "next_step": "If they confirm interest, offer a 10-minute screen share showing how their specific POS syncs tip reports automatically, then send a proposal tailored to their location count.",
          "effort": 2,
          "payoff": 4,
          "why_reps_miss": "Reps typically target existing owners without realizing that an open management role signals a heavy administrative burden and a fresh decision-maker."
        },
        {
          "name": "The Liquor License Transfer Alert",
          "signal": "Public state or municipal alcohol control board filings showing a change in restaurant ownership, business entity name, or liquor license transfer.",
          "why_it_works": "New owners inherit existing staff and tip structures but have zero established payroll workflows, making them extremely eager to set up clean, automated systems from day one.",
          "where": [
            "State Alcoholic Beverage Control (ABC) board public lookup portals",
            "Local municipal business license registry websites",
            "County clerk public record filings",
            "OpenCorporates (opencorporates.com) for recent LLC formations in the hospitality sector"
          ],
          "steps": [
            "Monitor local state ABC or county business filing updates monthly for newly issued restaurant liquor licenses.",
            "Cross-reference the business address with Google Maps to confirm if it's an ownership change of an existing venue or a brand new spot.",
            "Find the newly registered owner or principal via state business filings or LinkedIn.",
            "Reach out directly congratulating them on the transition and offering a streamlined payroll setup."
          ],
          "message": "Hi [Name], saw the recent liquor license transfer filing for [Company]—congratulations on taking over the space. Setting up payroll and daily tip structures from scratch for an inherited staff is always a logistical hurdle. We help independent spots automate tip pooling and POS hour sync so you don't get buried in manual math. Open to seeing how it works?",
          "next_step": "Acknowledge the major project of taking over a venue, validate their timeline, and book a brief discovery call to map out their current POS and staff size.",
          "effort": 4,
          "payoff": 5,
          "why_reps_miss": "Most sales teams do not monitor dry government regulatory databases, leaving these high-intent ownership transitions completely untouched."
        },
        {
          "name": "The POS Ecosystem Expansion",
          "signal": "Restaurants publicly announcing or displaying updates to their point-of-sale hardware/software ecosystem (e.g., Toast, Square, Clover partner badges on websites or social posts).",
          "why_it_works": "Changing or upgrading a POS system causes massive friction with legacy payroll setups and tip-out sheets, forcing operators to look for modern, native integrations immediately.",
          "where": [
            "Restaurant websites (checking footer tech tags or integrated online ordering widgets)",
            "Instagram and Facebook local restaurant tags showcasing new terminal installations",
            "BuiltWith (builtwith.com) lookup for regional hospitality tech changes",
            "Local Facebook restaurant owner groups"
          ],
          "steps": [
            "Identify independent restaurants upgrading their POS through social media announcements or website badge changes.",
            "Verify their current staff size (15-60 employees) via LinkedIn or Google Maps review volume.",
            "Reach out acknowledging the recent tech upgrade and offering the missing link for tip management.",
            "Reference their specific POS ecosystem in the outreach."
          ],
          "message": "Hi [Name], noticed you recently rolled out [POS System] at [Company]. Usually, once the new terminals are in, operators realize the default tip-out and payroll reporting still requires a ton of manual spreadsheet work. We built a direct integration for [POS System] that automates tip pooling entirely. Mind if I send a 60-second video of how it links up?",
          "next_step": "Send a concise Loom video showing the exact POS integration workflow, then ask for a 10-minute chat to review pricing for their location.",
          "effort": 3,
          "payoff": 4,
          "why_reps_miss": "Reps view POS platforms as competitors rather than integration goldmines where technical change creates an immediate buying window."
        },
        {
          "name": "The Yelp Review Sentiment Signal",
          "signal": "Public Yelp or Google reviews mentioning service slowness, front-of-house friction, or high staff turnover, combined with public replies from the owner.",
          "why_it_works": "High staff turnover and low morale often stem from unfair or messy tip distribution, which directly impacts customer service and is a hidden pain point for the owner.",
          "where": [
            "Yelp search for independent restaurants in target metros",
            "Google Maps reviews filtered by lowest ratings with owner responses",
            "OpenTable review trends",
            "TripAdvisor restaurant feedback"
          ],
          "steps": [
            "Scan local restaurant reviews for mentions of staff turnover, new faces constantly, or service confusion.",
            "Confirm the owner is active in responding to reviews (showing they care about operations).",
            "Craft a tactful message focused entirely on back-of-house administrative relief that boosts team retention.",
            "Never mention the bad reviews directly; focus on the operational root cause (payroll and tip stability)."
          ],
          "message": "Hi [Name], running a tight ship at [Company] with a revolving door of front-of-house staff is exhausting. A lot of independent owners find that manual tip calculations cause quiet friction and turnover among servers. We automate tip pooling so payouts are transparent, fair, and done in minutes. Worth exploring how other local spots keep staff happy?",
          "next_step": "Pivot the conversation to staff retention challenges, then demonstrate how transparent tip-out reports eliminate server disputes.",
          "effort": 3,
          "payoff": 3,
          "why_reps_miss": "Reps are afraid to look at negative reviews, or they clumsily quote the reviews back to the owner, which kills trust instantly."
        },
        {
          "name": "The Local Restaurant Association Member Directory",
          "signal": "New inductees or active members listed in state or city restaurant association directories and hospitality guilds.",
          "why_it_works": "Independent operators who invest time in local associations are actively looking to network, solve operational bottlenecks, and adopt best practices recommended by peers.",
          "where": [
            "State Restaurant Association member directories (e.g., Texas Restaurant Association, California Restaurant Association)",
            "Local chapter rosters of the National Restaurant Association",
            "Regional hospitality alliance attendee lists",
            "Local chamber of commerce food and beverage committee rosters"
          ],
          "steps": [
            "Access public member directories on state or regional restaurant association websites.",
            "Filter for independent operators matching the 1-3 location size criteria.",
            "Connect with the principal owner or general manager on LinkedIn mentioning the shared association network.",
            "Invite them to compare notes on current payroll and tip compliance hurdles."
          ],
          "message": "Hi [Name], saw you're active with the [State] Restaurant Association. Talking with other local independent owners lately, the biggest hidden drain on time is still manual tip-out math and payroll compliance. We built a streamlined tool specifically for restaurants your size. Open to a quick peer comparison next week?",
          "next_step": "Leverage the association context to build instant credibility, share a brief case study of a fellow member, and schedule a demo.",
          "effort": 2,
          "payoff": 3,
          "why_reps_miss": "Reps rely solely on generic B2B databases and ignore niche trade association rosters where local buyers group together."
        },
        {
          "name": "The New Location Expansion Permit",
          "signal": "Commercial building permits, zoning filings, or health department permit applications for second or third location expansions.",
          "why_it_works": "Expanding from one location to two instantly doubles administrative complexity; what worked on a single spreadsheet breaks down completely under multi-unit operations.",
          "where": [
            "City building permit and zoning application portals",
            "County health department new food service permit filings",
            "Local business journal real estate expansion columns",
            "Commercial real estate brokerage lease announcement press releases"
          ],
          "steps": [
            "Review municipal building permit and health department filings monthly for restaurant construction or opening permits.",
            "Match the applicant LLC or owner name against their existing single-location restaurant.",
            "Reach out specifically to congratulate them on scaling to unit number two.",
            "Position your software as the multi-location operational safeguard."
          ],
          "message": "Hi [Name], saw the health permit filing for the new [Company] location—congrats on expanding to a second spot. Going from one location to two usually turns payroll and tip management into a spreadsheet nightmare. We help multi-unit restaurants centralize hours and tips across locations instantly. Want to see how it saves hours before opening day?",
          "next_step": "Tap into their excitement around expansion, discuss their timeline for opening the new kitchen, and map out a multi-unit software trial.",
          "effort": 4,
          "payoff": 5,
          "why_reps_miss": "Most reps wait until a second location is fully open and struggling before reaching out, missing the critical pre-launch preparation window."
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
      "icp_summary": "Mid-size law firms with 50-500 employees seeking to protect client data, satisfy ethics rules, and train staff on cybersecurity.",
      "start_here": {
        "play_index": 0,
        "reasoning": "The lateral partner hire play targets high-value decision-makers at the exact moment they are reviewing firm operations, bringing immediate credibility and a warm reason to reach out without cold pitching."
      },
      "plays": [
        {
          "name": "The Lateral Partner Migration",
          "signal": "A mid-size law firm recently announced the lateral hire of a senior partner or a new practice group leader from another firm.",
          "why_it_works": "New partners often bring sensitive client lists and audit security posture immediately upon arrival, making the IT Director or Managing Partner hyper-focused on compliance and training gaps.",
          "where": [
            "Law360 Personnel Section",
            "Above the Law career moves column",
            "Firm news and press release pages",
            "LinkedIn announcements filtered by mid-size law firms"
          ],
          "steps": [
            "Monitor Law360 and LinkedIn weekly for lateral partner announcements in target regions.",
            "Identify the firm's CIO, IT Director, or Managing Partner.",
            "Verify firm headcount using LinkedIn or state bar directories to ensure 50-500 size.",
            "Send a hyper-personalized note referencing the onboarding of the new practice group."
          ],
          "message": "Hi [Name], saw the announcement about [Partner Name] joining [Firm Name] to lead the new practice group. Every time a firm scales up with lateral partners, onboarding staff securely on client confidentiality rules becomes a massive lift. We help firms like yours run legal-specific phishing and security training that also grants CLE credits. Worth a quick chat on how we handle the onboarding data protection side?",
          "next_step": "Acknowledge the reply, validate their focus on secure onboarding, and offer a 10-minute preview of the CLE-eligible training portal specifically designed for law firms.",
          "effort": 2,
          "payoff": 4,
          "why_reps_miss": "Most reps look for tech spending triggers rather than organizational personnel changes that naturally create security bottlenecks."
        },
        {
          "name": "ABA Model Rule Compliance Windows",
          "signal": "State bar associations release updated ethics opinions or mandatory CLE deadlines regarding technology competence and data protection.",
          "why_it_works": "Lawyers are legally required to complete CLE credits and maintain competence regarding cybersecurity under ABA Model Rule 1.1, creating instant urgency when deadlines approach.",
          "where": [
            "State Bar Association CLE calendar pages",
            "Legal ethics blogs (e.g., Legal Ethics Forum)",
            "ABA Center for Professional Responsibility announcements",
            "Google site search: site:americanbar.org cybersecurity ethics opinion"
          ],
          "steps": [
            "Track upcoming state bar CLE reporting deadlines across key target states.",
            "Cross-reference reporting deadlines with mid-size firms in those states.",
            "Prepare outreach highlighting how your training fulfills both cybersecurity awareness and ethics CLE requirements simultaneously.",
            "Deploy sequence 45 days prior to the state reporting deadline."
          ],
          "message": "Hi [Name], with the upcoming state bar CLE reporting deadline approaching, I know your attorneys are scrambling for ethics and tech-competence credits. We provide security awareness training that doubles as CLE-eligible credits specifically built around client confidentiality. Are your attorneys set for their tech credits this cycle?",
          "next_step": "Send a link to your course syllabus outlining exact CLE credit breakdowns by state, and suggest a brief call to review implementation.",
          "effort": 3,
          "payoff": 5,
          "why_reps_miss": "Reps pitch IT security features instead of packaging the product as an easy solution to mandatory lawyer continuing education requirements."
        },
        {
          "name": "Insurance Renewal Audits",
          "signal": "Law firm publishes or shares updates regarding obtaining or renewing Cyber Liability Insurance policies.",
          "why_it_works": "Cyber insurers now demand proof of documented, ongoing employee phishing training and testing before underwriting or renewing policies for law firms.",
          "where": [
            "Legal management association newsletters (ALA chapters)",
            "LinkedIn posts from firm COOs or Executive Directors discussing risk management",
            "Broker announcements (e.g., Aon, Marsh legal practice groups)",
            "State bar liability carrier bulletins"
          ],
          "steps": [
            "Monitor Association of Legal Administrators (ALA) local chapter newsletters and member updates.",
            "Identify COOs or Executive Directors discussing insurance renewals or risk mitigation.",
            "Draft a message focusing on carrier compliance requirements and automated reporting.",
            "Reach out with resources showing how your simulation logs satisfy insurer audit questionnaires."
          ],
          "message": "Hi [Name], managing cyber insurance renewals for a 150-person firm right now is brutal—especially with carriers requiring proof of continuous phishing simulations. We help mid-size firms generate the exact compliance reports underwriters ask for, while keeping attorneys engaged. How seamless was your last policy audit?",
          "next_step": "Provide a sample insurer compliance report template and offer to show how it automates vendor audit requirements.",
          "effort": 3,
          "payoff": 4,
          "why_reps_miss": "They focus exclusively on IT departments and miss the Executive Directors and COOs who own insurance, risk, and administrative overhead."
        },
        {
          "name": "New Office Launch & Expansion",
          "signal": "A mid-size firm announces a geographic expansion, opening a new regional office, or merging with a smaller local boutique.",
          "why_it_works": "Opening a new office introduces remote access points, unvetted local networks, and disparate IT setups that heighten security risks before standardization occurs.",
          "where": [
            "Law.com regional law firm expansions",
            "Local business journal legal section RSS feeds",
            "Firm press release archives",
            "LinkedIn company page growth updates"
          ],
          "steps": [
            "Track regional law firm expansion news using Google Alerts and local business journals.",
            "Confirm firm size falls within the 50-500 employee bracket.",
            "Identify the IT Director or CIO responsible for standardizing the new infrastructure.",
            "Initiate contact highlighting the security risks inherent in multi-office expansion."
          ],
          "message": "Hi [Name], congrats on the new regional office opening. Merging networks and onboarding new local staff always creates blind spots for social engineering attacks. We specialize in fast-rolling out legal security training across multi-office firms to get everyone on the same page. Open to comparing notes on how you're securing the new location?",
          "next_step": "Discuss their timeline for network integration and offer a streamlined rollout plan for the new office staff.",
          "effort": 2,
          "payoff": 3,
          "why_reps_miss": "Reps treat expansion strictly as a real estate or PR milestone rather than an operational trigger for security vulnerability."
        },
        {
          "name": "Legal Tech Stack Job Postings",
          "signal": "A law firm posts a job opening for an Information Security Manager, Legal IT Administrator, or Compliance Officer.",
          "why_it_works": "A new hire or dedicated role means leadership has unlocked budget and mandated a focus on security posture improvement, making them eager for turnkey solutions.",
          "where": [
            "Indeed job board search: \"law firm\" AND (\"information security\" OR \"compliance\")",
            "LinkedIn Job Search filtered by Legal Services and 51-500 employees",
            "ILTA (International Legal Technology Association) career center",
            "Glassdoor job listings for mid-size firms"
          ],
          "steps": [
            "Scan legal job boards weekly for newly opened security or IT leadership roles.",
            "Identify the incumbent IT Director or COO if the role is brand new, or the newly hired persona if listed.",
            "Craft a message acknowledging the scaling of their security team and offering a turnkey training tool that lightens their load.",
            "Send via LinkedIn or direct email."
          ],
          "message": "Hi [Name], noticed [Firm Name] is expanding its security team with the new [Job Title] posting. When a firm stands up dedicated security resources, training staff without annoying billable attorneys is priority one. We provide legal-specific phishing simulations that require zero internal maintenance. Are you currently evaluating training vendor options for the incoming team?",
          "next_step": "Share a brief overview of how your platform integrates with existing tech stacks and requires zero administrative overhead from their new hire.",
          "effort": 2,
          "payoff": 4,
          "why_reps_miss": "They wait for the new hire to settle in for months instead of reaching out right when the job posting signals active budget and pain."
        },
        {
          "name": "Bar Association Conference Speakers",
          "signal": "An attorney or IT leader from a target law firm is scheduled to speak on a panel about legal ethics, data privacy, or cybersecurity at a state or national bar event.",
          "why_it_works": "Speakers on legal tech and security are recognized thought leaders internally; engaging them on their published topics builds instant peer rapport.",
          "where": [
            "ABA TECHSHOW speaker directory",
            "State bar convention program agendas",
            "Legal cybersecurity conference line-ups (e.g., LegalSEC Summit)",
            "LinkedIn event pages for legal associations"
          ],
          "steps": [
            "Review speaker lists for upcoming legal tech and ethics conferences.",
            "Filter for speakers working at mid-size law firms (50-500 employees).",
            "Review their session abstract or talking points.",
            "Reach out referencing their specific session topic with a thoughtful, non-salesy insight."
          ],
          "message": "Hi [Name], saw your upcoming session at the bar conference on protecting client confidentiality against modern phishing tactics. Spot on point regarding how sophisticated social engineering has become for law firms. We built a training platform specifically around those exact scenarios that also clears CLE requirements. Would love your perspective on how firms are tackling attorney engagement.",
          "next_step": "Ask for their feedback on a specific industry trend they mentioned, then transition into a 15-minute virtual coffee to show the platform.",
          "effort": 3,
          "payoff": 3,
          "why_reps_miss": "Reps attend conferences as attendees looking for booths, ignoring the actual speakers who hold influence within target firms."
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
      "icp_summary": "Independent medical/dental practices and medical office building property managers seeking reliable, infection-controlled commercial cleaning services.",
      "start_here": {
        "play_index": 0,
        "reasoning": "The new dental practice license play targets businesses at their inception when establishing compliant vendor contracts is an urgent, top-of-mind priority."
      },
      "plays": [
        {
          "name": "New Dental & Medical License Filings",
          "signal": "A state dental board or medical board issues a newly approved practice license or corporate entity registration.",
          "why_it_works": "New practices must pass health and safety inspections before treating patients, making secure, compliant janitorial contracting an immediate operational priority.",
          "where": [
            "State Department of Health professional licensing portals",
            "State Secretary of State business registration filings",
            "Open-data municipal portals for new commercial business permits",
            "Google site: search queries on state board domain extensions"
          ],
          "steps": [
            "Pull weekly lists of newly registered medical and dental LLCs or professional corporations from state public databases.",
            "Cross-reference the business address with commercial real estate directories to filter out home-based practices.",
            "Find the practice owner or newly appointed office manager on LinkedIn using the company name filter.",
            "Send a lightweight, value-focused outreach message referencing their upcoming facility opening."
          ],
          "message": "Hi [Name], saw your new practice filing for [Company] in [City]. Before opening doors, healthcare boards require strict infection-control protocols that standard commercial cleaners often miss. We provide documented, medical-grade cleaning logs designed specifically for dental and medical offices. Are you currently locked in with a cleaning vendor for the new space, or open to a quick comparison?",
          "next_step": "Offer a 10-minute site walk-through to review their architectural layout and provide a tailored compliance cleaning spec sheet.",
          "effort": 2,
          "payoff": 5,
          "why_reps_miss": "Most reps wait until a business is fully open and settled with an existing vendor, rather than catching them during the pre-launch vendor setup window."
        },
        {
          "name": "Medical Office Building Tenant Turnover",
          "signal": "A property manager of a medical office building lists a newly vacant or recently leased suite.",
          "why_it_works": "Incoming medical tenants require deep terminal cleaning and ongoing specialized sanitation, and property managers often prefer standardized vendors across their building suites.",
          "where": [
            "LoopNet and Crexi commercial real estate listings for medical office buildings",
            "Property management company websites managing local MOBs",
            "Local business journal real estate transaction columns",
            "CoStar property databases"
          ],
          "steps": [
            "Monitor local medical office building leasing updates for newly signed tenant announcements.",
            "Identify the property management company and the specific property manager overseeing the building.",
            "Verify contact details via company staff directories or professional networking profiles.",
            "Reach out directly to the property manager to offer turn-key cleaning solutions for incoming medical tenants."
          ],
          "message": "Hi [Name], noticed a new medical tenant signed at [Property Name]. Incoming practices usually need specialized infection-control prep before moving in, and property managers often look for reliable vendors who understand clinical standards. We handle medical-grade turnovers and ongoing janitorial for MOBs. Do you typically handle vendor introductions for new tenants, or do they source independently?",
          "next_step": "Propose a preferred vendor agreement that saves the property manager time while maintaining high building standards.",
          "effort": 3,
          "payoff": 4,
          "why_reps_miss": "Reps target the medical tenants directly instead of building leverage with the property managers who control multiple suites across entire buildings."
        },
        {
          "name": "OSHA and Health Department Bulletin Watch",
          "signal": "Local or federal health agencies publish updated infection control guidelines or compliance bulletins for outpatient clinics.",
          "why_it_works": "Regulatory updates create immediate anxiety around compliance and documentation, making practice managers hyper-responsive to services that guarantee audit-ready cleaning logs.",
          "where": [
            "OSHA regional enforcement updates and local health department newsletters",
            "State dental and medical board regulatory announcements",
            "CDC healthcare infection control guideline updates",
            "Association for Professionals in Infection Control and Epidemiology regional feeds"
          ],
          "steps": [
            "Subscribe to regional health department and OSHA healthcare advisory feeds.",
            "Build a targeted list of local independent clinics and dental practices in the affected jurisdiction.",
            "Craft a helpful, non-alarmist message sharing how your cleaning logs map directly to the updated guidelines.",
            "Reach out to office managers responsible for daily clinic operations."
          ],
          "message": "Hi [Name], with the recent updates to regional clinical hygiene guidelines, ensuring your cleaning logs are audit-ready can be a headache. Our crews are specifically trained in medical infection control, and we provide timestamped documentation after every clean. Are your current cleaning logs set up to pass a sudden health department check without extra prep?",
          "next_step": "Send a sample digital cleaning log and offer a quick 10-minute audit of their current sanitization protocol.",
          "effort": 3,
          "payoff": 3,
          "why_reps_miss": "Sales reps treat cleaning as a commodity rather than tying it to timely regulatory compliance and risk management."
        },
        {
          "name": "Dental Practice Acquisition & Ownership Transition",
          "signal": "An established dentist announces retirement or the practice is acquired by a new younger dentist or dental support group.",
          "why_it_works": "New owners frequently audit all existing operating expenses and vendor contracts within their first 90 days to modernize operations.",
          "where": [
            "Dental practice transition broker websites (e.g., ADS Dental Practice Transitions)",
            "Local dental society newsletters announcing practice sales and retirements",
            "State corporate registry filings showing changes in corporate officers",
            "LinkedIn announcements from incoming practice owners"
          ],
          "steps": [
            "Track local dental transition broker announcements and dental society member news.",
            "Identify the incoming owner or lead clinical director of the acquired practice.",
            "Check practice online presence to confirm the transition is recent (under 90 days).",
            "Send a concise message acknowledging the transition and offering a fresh vendor audit."
          ],
          "message": "Hi [Name], congratulations on taking over [Practice Name]. During a transition, reviewing legacy vendor contracts is usually on the checklist, especially for clinical cleaning where infection control is non-negotiable. We provide certified medical-grade cleaning with documented logs for local dental practices. Are you keeping the previous janitorial service, or evaluating options during the transition?",
          "next_step": "Secure an introductory call with the new owner or practice manager to review custom cleaning specifications.",
          "effort": 2,
          "payoff": 4,
          "why_reps_miss": "Reps miss ownership changes because they rely on static contact databases that take months to update after a buyout."
        },
        {
          "name": "Office Manager Job Postings",
          "signal": "A medical or dental practice posts a job opening for an 'Office Manager' or 'Practice Administrator'.",
          "why_it_works": "New office managers are tasked with evaluating operational efficiencies and vendor performance to prove their value early in their tenure.",
          "where": [
            "Indeed and ZipRecruiter searches for 'Medical Office Manager' or 'Dental Practice Manager' with local filters",
            "LinkedIn job search filtered by healthcare industry and administrative titles",
            "State dental association career boards",
            "Medical Group Management Association regional job boards"
          ],
          "steps": [
            "Monitor active job listings for medical and dental office managers in your territory.",
            "Identify the practice and find the managing partner or incoming administrative contact.",
            "Reach out to welcome the hiring effort and address a common operational burden: managing the cleaning crew.",
            "Position your service as a way to take vendor management completely off the new manager's plate."
          ],
          "message": "Hi [Name], saw you're hiring an office manager at [Practice Name]. One of the first headaches a new manager usually inherits is chasing down the night cleaning crew when standards slip. We provide medical-grade cleaning with strict logs so your next manager never has to babysit the janitors. Would it be helpful to compare notes on your current cleaning setup?",
          "next_step": "Offer a seamless transition proposal that the incoming manager can easily plug into their operations manual.",
          "effort": 2,
          "payoff": 3,
          "why_reps_miss": "Reps view job postings exclusively as hiring signals for HR tools, ignoring the operational friction points that new hires are forced to fix."
        },
        {
          "name": "Local Healthcare Expansion and Remodel Permits",
          "signal": "A medical or dental clinic pulls a municipal building or remodeling permit for suite expansion.",
          "why_it_works": "Construction and remodeling generate heavy fine dust and biohazard risks, requiring specialized post-construction medical cleaning before clinical operations resume.",
          "where": [
            "Municipal building department online permit search portals",
            "County commercial construction and remodeling permit feeds",
            "Local commercial real estate development journals",
            "BuildZoom or similar public permit aggregation tools"
          ],
          "steps": [
            "Search weekly municipal permit filings for medical, dental, clinic, and healthcare tenant improvements.",
            "Record the practice name, address, and scope of construction.",
            "Look up the practice owner or clinic director on professional directories.",
            "Reach out just as construction nears completion to offer specialized post-construction clinical sanitation."
          ],
          "message": "Hi [Name], saw that [Practice Name] pulled a remodeling permit for your space. Standard cleaners often leave behind fine drywall dust that violates medical air quality and sanitation standards. Our crews specialize in post-construction clinical terminal cleaning with full documentation. Are you handling construction cleanup in-house, or looking for a certified crew?",
          "next_step": "Connect with the project lead or practice manager to provide a fixed-bid post-construction cleaning estimate.",
          "effort": 4,
          "payoff": 4,
          "why_reps_miss": "Reps only look for fully finished offices, completely missing the window when construction wraps up and specialized cleanup is urgently needed."
        }
      ]
    }
  }
];
