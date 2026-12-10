// PLACEHOLDER DEMO DATA: to be replaced with real Gemini output before publishing
//
// Each example has an `input` (what the form gets filled with) and a `result`
// shaped EXACTLY like the live Gemini JSON schema described in app.js
// (icp_summary, start_here, plays[]). Swap any `result` for real output and it just works.

window.DEMO_DATA = [
  {
    id: "restaurants",
    label: "Payroll for restaurants",
    emoji: "🍝",
    input: {
      product: "All-in-one payroll and tip-management software built for restaurants (tip pooling, tip-out reports, POS hour sync).",
      icp: "Independent restaurants with 1-3 locations and 15-60 employees. Buyer is the owner or general manager.",
      deal: "$150-$400 per location per month",
      tried: "Cold calling restaurants pulled from Google Maps and generic LinkedIn messages to owners."
    },
    result: {
      icp_summary: "Owner-operated restaurants (1-3 locations, 15-60 staff) where the owner or GM still runs payroll and tips by hand.",
      start_here: {
        play_index: 0,
        reasoning: "Public license records hand you a list of restaurants weeks before their first payroll. Nobody has sold them yet, the owner is actively buying systems, and the list is free and refreshes every week. Low effort, highest timing advantage."
      },
      plays: [
        {
          name: "The Pre-Opening Paper Trail",
          signal: "A new liquor license application or a 'License' type health inspection on a restaurant that is not open yet.",
          why_it_works: "Before a restaurant opens, the owner is picking a POS, a scheduling tool and a payroll provider all in the same few weeks. Reach them in that window and you are a choice, not a switch.",
          where: [
            "City open-data portals (e.g. Chicago Data Portal: 'Food Inspections', filter Inspection Type = License)",
            "State liquor control commission pending-application lists",
            "Local news 'coming soon' and Eater city 'openings' roundups",
            "Search: \"liquor license\" \"public hearing\" restaurant [your city]"
          ],
          steps: [
            "Pull the last 30 days of license inspections or liquor applications for your metro and export to a sheet.",
            "Remove chains and franchises; keep independents with a real business name and address.",
            "Find the owner via the restaurant's website, Instagram bio, or the business entity filing on the Secretary of State site.",
            "Reach out within 7 days of the filing, then again the week of their opening."
          ],
          message: "Hi [Name], saw [Restaurant] just went through its pre-opening license step. Congrats. Most owners I talk to at this stage are picking POS, scheduling and payroll in the same two weeks, and tips are the part that bites later. We set up payroll with tip pooling and tip-out reports already built in, before your first shift. Is payroll already decided, or still on the open-items list?",
          next_step: "Offer a 15-minute 'opening-week payroll checklist' call. Bring a one-page checklist (tip pool rules, first pay date, new-hire forms) so the meeting is useful even if they do not buy.",
          effort: 2,
          payoff: 5,
          why_reps_miss: "Reps prospect restaurants that already exist on Google Maps. Restaurants that are not open yet are invisible there, so the best-timed buyers never make the list."
        },
        {
          name: "Hiring Their First GM",
          signal: "An independent restaurant posting a General Manager or Assistant GM job on Indeed, Culinary Agents or Poached.",
          why_it_works: "When an owner hires a GM, they are handing off operations. The new GM wants clean systems and the owner wants fewer hours on admin. Payroll is the first thing that gets standardized.",
          where: [
            "Indeed: \"general manager\" restaurant [city], filter by company with under 50 employees",
            "Culinary Agents job board (filter: Management)",
            "Poached Jobs (Pacific Northwest and other metros)",
            "The restaurant's own 'Careers' or 'Join our team' page"
          ],
          steps: [
            "Search GM and AGM postings in your metro from the last 14 days.",
            "Skip groups with 10+ locations; keep owner-run spots with 1-3 locations.",
            "Read the posting for clues: 'manage payroll', 'tip reports', 'scheduling' are gold.",
            "Message the owner, not the GM, and position yourself as making the new GM's first 90 days easier."
          ],
          message: "Hi [Name], noticed [Restaurant] is hiring a GM. Your posting mentions they will own scheduling and payroll. Owners usually tell me the handoff is where tip reports get messy. We give the new GM one place for hours, tips and payroll, so you are not the backup bookkeeper. Worth a quick look before your new GM starts?",
          next_step: "Propose a joint call once the GM is hired: 'I will walk your new GM through it in 20 minutes.' Two decision makers on one call closes faster.",
          effort: 2,
          payoff: 4,
          why_reps_miss: "Sales teams read job postings as 'they are busy', not as a buying signal. A management hire is a change in who owns the process, which is the best time to change tools."
        },
        {
          name: "Toast & Square Order Pages",
          signal: "The restaurant takes online orders through a Toast or Square ordering page, which tells you their POS.",
          why_it_works: "Knowing their POS lets you open with a specific integration story instead of a generic pitch. 'Your Toast hours flow straight into payroll' is concrete and easy to say yes to.",
          where: [
            "Google: site:toasttab.com \"[your city]\"",
            "Google: site:square.site restaurant \"[your city]\"",
            "'Order online' button on the restaurant's website (hover the link to see the domain)",
            "Toast's and Square's public partner marketplaces, to confirm your integration listing"
          ],
          steps: [
            "Run the site: searches and collect restaurant names and ordering URLs.",
            "Group the list by POS so each segment gets one tailored message.",
            "Confirm they are independent and in your size range using their website and Google reviews count.",
            "Lead with the hour-sync story and a 2-minute screen recording of that exact integration."
          ],
          message: "Hi [Name], I saw [Restaurant] runs online orders through Toast. Quick one: when payroll runs, are your Toast hours and tips flowing in automatically, or is someone re-typing them? We sync straight from Toast so tip pools and payroll come out of the same numbers. Would a 2-minute video of that be useful?",
          next_step: "Send the 2-minute video on yes. Follow up with a short call to map their current pay-period process and show the time saved per week.",
          effort: 2,
          payoff: 4,
          why_reps_miss: "Most reps never check what POS a prospect uses, so every message sounds the same. The ordering link is sitting on the restaurant's own homepage."
        },
        {
          name: "Tip Law Change Countdown",
          signal: "A local wage change for tipped workers, such as Chicago's ordinance phasing out the tipped minimum wage in yearly steps.",
          why_it_works: "A dated legal change forces every restaurant in that city to update pay rates and tip handling. It is a deadline you did not have to invent.",
          where: [
            "City or state labor department pages on minimum wage and tipped wage",
            "State restaurant association news and member alerts",
            "Local business news coverage of the next wage step",
            "Reddit r/restaurateur and r/KitchenConfidential threads about the change"
          ],
          steps: [
            "Confirm the exact date and rules of the next wage step from the official government page.",
            "Build a list of independents in that city (license data, Google Maps, association member lists).",
            "Create a one-page 'what changes on your payroll' explainer (no legal advice, just the mechanics).",
            "Send the explainer 6-8 weeks before the effective date, then follow up 2 weeks before."
          ],
          message: "Hi [Name], with the next step of Chicago's tipped-wage phase-out coming up, a lot of owners are re-doing their pay rates and tip pools at once. I put together a one-page sheet on what changes inside payroll (not legal advice, just the mechanics). Want me to send it over?",
          next_step: "The explainer earns the reply. Offer a 15-minute review of their current tip setup against the new rates, then show how the software handles it.",
          effort: 2,
          payoff: 4,
          why_reps_miss: "Reps treat law changes as news, not as a calendar. Anything with an effective date is a reason to call every restaurant in that city."
        },
        {
          name: "Restaurant CPAs as a Channel",
          signal: "Bookkeepers and CPA firms that advertise a restaurant or hospitality specialty.",
          why_it_works: "One restaurant-focused accountant can have 20-50 restaurant clients and hates cleaning up tip and payroll messes. Win one partner and you get warm intros instead of cold calls.",
          where: [
            "Google: \"restaurant accounting\" OR \"restaurant bookkeeping\" [city]",
            "Intuit QuickBooks ProAdvisor directory (filter: industry = restaurants)",
            "Speakers and sponsors at your state restaurant association events",
            "LinkedIn: titles like 'Partner, Hospitality Practice' at regional CPA firms"
          ],
          steps: [
            "Build a list of 20 restaurant-focused bookkeepers and CPA firms in your region.",
            "Offer something useful first: a free accountant view, a clean export format, or a co-hosted webinar for their clients.",
            "Ask for one pilot client, then report back with what got easier for the accountant.",
            "Turn the pilot into a simple referral arrangement (fully disclosed to the end client)."
          ],
          message: "Hi [Name], I noticed your firm focuses on restaurant clients. Curious: how much of your month-end time goes to fixing tip and payroll entries? We built restaurant payroll that exports clean to QuickBooks, and accountants get their own login. Would you be open to seeing it with one client in mind?",
          next_step: "Run a 30-minute demo built around one of their real (anonymized) month-end headaches. Close on a single pilot client, not a full partnership.",
          effort: 4,
          payoff: 5,
          why_reps_miss: "It takes weeks before a partner sends the first lead, and reps are measured on this month's meetings. The patient rep builds a pipeline that refills itself."
        },
        {
          name: "Staff Reviews About Late Pay",
          signal: "Public employee reviews on Indeed or Glassdoor that mention late paychecks, missing tips or confusing tip-outs.",
          why_it_works: "These are pain points the owner may not even know are public. Retention is a huge cost in restaurants, and payroll errors are a fixable reason staff leave.",
          where: [
            "Indeed company reviews: search the restaurant name, read 'Cons'",
            "Glassdoor reviews for local restaurant groups",
            "Search: \"[restaurant name]\" reviews \"tips\" OR \"paycheck\""
          ],
          steps: [
            "Read reviews only on the public site, by hand. Do not scrape or copy reviewer details.",
            "Shortlist restaurants where 2+ recent reviews mention pay or tips.",
            "Open with empathy and a retention angle, never 'I saw people complaining about you.'",
            "Offer a free tip-pool setup review as the low-pressure next step."
          ],
          message: "Hi [Name], straight question: is tip payout ever a sore spot with your team? I ask because staff turnover around pay timing comes up with almost every restaurant owner I talk to, and it is usually a process problem, not a people problem. We help owners pay tips on time and show every server how theirs was calculated. Open to comparing notes?",
          next_step: "If they engage, ask how tips are calculated today and offer a short teardown of their tip-out sheet. Show the server-facing tip breakdown in the demo.",
          effort: 3,
          payoff: 4,
          why_reps_miss: "Reps read customer reviews, not employee reviews. The employee side is where payroll pain actually shows up."
        },
        {
          name: "Switching Chatter on Reddit",
          signal: "Owners and managers asking for payroll or tip-pool advice in public restaurant communities.",
          why_it_works: "Someone posting 'what payroll do you use for tip pooling?' is literally evaluating vendors right now.",
          where: [
            "Reddit: r/restaurateur, r/restaurantowners, r/KitchenConfidential",
            "Search: site:reddit.com \"tip pool\" payroll software",
            "Facebook groups for local restaurant owners (join and follow group rules)",
            "G2 and Capterra reviews of general payroll tools mentioning restaurants or tips"
          ],
          steps: [
            "Set a weekly 20-minute block to search these threads.",
            "Reply publicly with genuinely helpful advice first, and disclose that you work for a vendor.",
            "Only DM if the group rules allow it and the person asked for recommendations.",
            "Track which questions repeat and turn them into short content you can share."
          ],
          message: "Hi [Name], saw your post asking how other owners handle tip pooling in payroll. Full disclosure, I work at a restaurant payroll company, so take this with salt: the biggest fix I see is calculating tips inside payroll instead of a spreadsheet. Happy to share a simple template either way. Want it?",
          next_step: "Send the template with no strings. A week later, check in on how it went and offer a 15-minute look at the automated version.",
          effort: 3,
          payoff: 3,
          why_reps_miss: "It feels slow and 'not real prospecting.' Done honestly, it is the warmest inbound you can create without a marketing budget."
        }
      ]
    }
  },

  {
    id: "lawfirms",
    label: "Cyber training for law firms",
    emoji: "⚖️",
    input: {
      product: "Security awareness and phishing-simulation training built for law firms, including CLE-eligible courses on cybersecurity and client confidentiality.",
      icp: "Mid-size law firms (50-500 employees). Buyers: CIO / IT Director, Director of Information Security, COO or Executive Director, and the managing partner for sign-off.",
      deal: "$8,000-$40,000 per year",
      tried: "Emailing managing partners directly and a booth at a state bar conference."
    },
    result: {
      icp_summary: "Mid-size law firms (50-500 staff) with an IT or security leader who must prove to clients and insurers that people, not just systems, are trained.",
      start_here: {
        play_index: 0,
        reasoning: "A newly hired security or IT leader has a mandate, a budget conversation coming, and no vendor loyalty yet. These hires are public and easy to find, so you can reach the right person in their first 90 days with very little research."
      },
      plays: [
        {
          name: "The New Security Leader's First 90 Days",
          signal: "A law firm hires or announces a new CIO, IT Director or Director of Information Security.",
          why_it_works: "New leaders want an early, visible win. Rolling out training is fast, measurable and easy to report to partners, which makes it a perfect first project.",
          where: [
            "LinkedIn Jobs: \"information security\" OR \"IT director\" + \"law firm\" or \"LLP\"",
            "Firm press releases and news pages announcing new hires",
            "Law.com and legal tech news 'people moves' sections",
            "ILTA (International Legal Technology Association) community and event speaker lists"
          ],
          steps: [
            "Track open security/IT leadership roles at 50-500 person firms; set a reminder for 60 days later when they are likely filled.",
            "Watch firm news pages for the announcement and note the new leader's title and start date.",
            "Wait 3-4 weeks after the start date so they have context but no plan yet.",
            "Lead with a 90-day plan template, not a product pitch."
          ],
          message: "Hi [Name], congrats on the new role at [Firm]. Most security leaders I talk to at law firms get asked early on, 'are our people trained?' by a client audit or the insurer. We run phishing simulations and short, CLE-eligible training built for attorneys, so you can show progress in 30 days. Want the 90-day rollout plan other firms have used?",
          next_step: "Send the plan, then offer a 20-minute call to adapt it to their firm. Close on a 60-day pilot with one office or practice group and a baseline phishing test.",
          effort: 2,
          payoff: 5,
          why_reps_miss: "Reps target the managing partner, who does not own the problem. The new security leader does, and is the one person actively looking for quick wins."
        },
        {
          name: "Cybersecurity CLE Requirements",
          signal: "States that now require cybersecurity or technology CLE credits, such as New York's Cybersecurity, Privacy and Data Protection requirement.",
          why_it_works: "Attorneys have to earn these credits anyway. If your training also counts for CLE, the firm checks a compliance box and attorneys actually show up.",
          where: [
            "State bar and court CLE requirement pages (New York, Florida, North Carolina and others)",
            "Firm 'Professional Development' or 'Knowledge Management' leader titles on LinkedIn",
            "Search: \"cybersecurity CLE\" requirement [state]"
          ],
          steps: [
            "Verify the exact rule and credit hours on the official state CLE page.",
            "Build a list of mid-size firms with large attorney counts in those states.",
            "Target the Director of Professional Development alongside IT, since they own CLE tracking.",
            "Offer one firm-wide CLE session as the door-opener."
          ],
          message: "Hi [Name], New York attorneys now need a cybersecurity credit in each CLE cycle. We run a one-hour, CLE-eligible session built on real law-firm phishing examples, so your attorneys earn the credit and IT gets a training record in the same hour. Would a firm-wide session this quarter be useful?",
          next_step: "Book the single session. Run a phishing baseline the same week and present results to IT and the COO as the case for the annual program.",
          effort: 3,
          payoff: 4,
          why_reps_miss: "Security vendors pitch IT and ignore the professional-development team, who already have a budget and a deadline."
        },
        {
          name: "Firms in the Middle of a Merger",
          signal: "Two law firms announce a merger or combination.",
          why_it_works: "Merging firms must unify IT systems, policies and training for staff who just got new email addresses, which is prime phishing territory. Someone has to own 'one standard for everyone.'",
          where: [
            "Law.com, Above the Law and local business journal merger coverage",
            "Firm press releases: search \"combination\" OR \"merger\" LLP law firm",
            "Legal consultancies' public law firm merger trackers and quarterly reports"
          ],
          steps: [
            "Track merger announcements each week and note the effective date.",
            "Identify the IT or security leader at the surviving firm.",
            "Reach out between announcement and the IT cutover, when policies are being written.",
            "Position training as part of the integration plan, not an extra project."
          ],
          message: "Hi [Name], congrats on the [Firm A] and [Firm B] combination. Mergers are when phishing spikes, since everyone suddenly gets new email addresses and unfamiliar senders. We help firms put one training standard in place across both teams before cutover. Is training on your integration list yet?",
          next_step: "Offer a pre-cutover phishing test across both legacy firms. Compare results side by side, which makes the need visible to leadership.",
          effort: 2,
          payoff: 4,
          why_reps_miss: "Reps assume merging firms are 'too busy.' Integration is exactly when new standards and vendors get chosen."
        },
        {
          name: "Peer Firm Breach Notices",
          signal: "A law firm in the same city or practice area appears on a state attorney general's public data breach notification list.",
          why_it_works: "When a peer firm has a breach, every managing partner nearby asks 'could that be us?' Outreach to the peers (not the breached firm) is timely and respectful.",
          where: [
            "State AG data breach notification databases (e.g. California, Maine, Washington publish these publicly)",
            "Search the lists for \"LLP\", \"law\", \"P.C.\"",
            "Legal news coverage of law firm cyber incidents"
          ],
          steps: [
            "Check the public breach lists weekly for law firms.",
            "Identify 10-20 similar-size firms in the same city or practice area.",
            "Do not name or speculate about the breached firm in outreach. Talk about the pattern, not the victim.",
            "Offer a free, no-obligation phishing baseline."
          ],
          message: "Hi [Name], several law firms have filed data breach notices this year, and most incidents I read about start with one convincing email. We run a quiet, no-cost phishing baseline so you know your click rate before a client or insurer asks. Would that be helpful for [Firm]?",
          next_step: "Run the baseline, then present the click rate with 2-3 anonymized examples of what fooled people. That report becomes the business case.",
          effort: 2,
          payoff: 4,
          why_reps_miss: "Most reps either ignore breach news or handle it clumsily. Using public filings tactfully, aimed at peers, is both ethical and effective."
        },
        {
          name: "Insurance Broker Partnerships",
          signal: "Brokers who place lawyers' professional liability and cyber insurance for law firms.",
          why_it_works: "Cyber insurers ask about security awareness training on applications and renewals. Brokers want their clients to look good to underwriters, so they have a reason to recommend you.",
          where: [
            "Google: \"lawyers professional liability\" broker [state]",
            "State bar 'member benefits' pages listing endorsed insurance programs",
            "Sponsors at state bar conferences and law firm management events"
          ],
          steps: [
            "Find 10 brokers or agencies with a law firm practice in your region.",
            "Offer a free resource for their clients, such as a renewal-ready training summary report.",
            "Co-host a short webinar: 'what underwriters ask law firms about training.'",
            "Agree on simple, disclosed referrals for interested firms."
          ],
          message: "Hi [Name], I noticed your agency places professional liability and cyber coverage for law firms. Do your clients struggle to answer the 'security awareness training' questions at renewal? We give firms a one-page training report they can hand to an underwriter. Open to a quick chat about whether that helps your clients?",
          next_step: "Pitch a co-branded webinar for their law firm clients. Every attendee firm becomes a warm lead introduced by someone they trust.",
          effort: 4,
          payoff: 5,
          why_reps_miss: "It is an indirect channel with a slow start, and reps want meetings this week. Brokers are already in every renewal conversation you want to be in."
        },
        {
          name: "Speakers on Legal Tech Stages",
          signal: "Law firm IT, security or KM leaders speaking about cybersecurity at ILTACON, ABA TECHSHOW, Legalweek or regional bar events.",
          why_it_works: "People who speak on a topic care about it publicly, and their talk gives you a specific, flattering reason to reach out.",
          where: [
            "Agenda and speaker pages for ILTACON, ABA TECHSHOW and Legalweek",
            "Recorded sessions and slides posted on event or firm websites",
            "Legal tech podcasts with law firm guests discussing security"
          ],
          steps: [
            "Pull speakers from last year's and this year's agendas with security-related talks.",
            "Watch or skim the talk and note one specific point they made.",
            "Reference that point and ask a genuine question.",
            "Invite them to a small peer roundtable instead of a sales demo."
          ],
          message: "Hi [Name], caught your session on law firm security at [Event]. Your point about attorneys being the hardest group to train stuck with me. We build training around that exact problem: short, case-style, and CLE-eligible. Curious, what has actually worked for getting partners to complete training at [Firm]?",
          next_step: "Continue the conversation on their answer, then invite them to a small roundtable with peer firms. Demos come after trust.",
          effort: 2,
          payoff: 3,
          why_reps_miss: "Reps treat conferences as booth traffic. The speaker list is a free, pre-qualified list of people who care."
        },
        {
          name: "Client Audit Pressure",
          signal: "Firms whose major clients are banks, insurers or healthcare companies, which send outside counsel security questionnaires.",
          why_it_works: "Corporate clients increasingly require proof of staff training from their law firms. Failing a client audit puts revenue at risk, so the firm moves fast.",
          where: [
            "Firm practice area pages: banking, insurance, healthcare, privacy",
            "Chambers & Partners and similar directory rankings by practice area",
            "Job posts mentioning \"client security questionnaires\" or \"outside counsel guidelines\""
          ],
          steps: [
            "Shortlist mid-size firms with strong financial services or healthcare practices.",
            "Look for job postings that mention security questionnaires or audits.",
            "Lead with the client-audit angle to the COO and IT leader.",
            "Offer a questionnaire-ready training report as the hook."
          ],
          message: "Hi [Name], firms with big financial services and healthcare clients tell me the outside counsel security questionnaires keep getting longer, and 'show us your training records' is now standard. We give firms audit-ready training reports in one click. How is [Firm] handling those questionnaires today?",
          next_step: "Ask to see (redacted) the training questions from a recent client questionnaire, then map each one to a report you can produce. That makes the value concrete.",
          effort: 3,
          payoff: 4,
          why_reps_miss: "Reps sell 'stop phishing.' Firms buy 'keep our biggest clients happy.' Matching the client-audit pain changes the conversation."
        }
      ]
    }
  },

  {
    id: "cleaning",
    label: "Cleaning for medical offices",
    emoji: "🧼",
    input: {
      product: "Commercial cleaning for medical and dental offices, with infection-control trained crews, after-hours service and documented cleaning logs.",
      icp: "Independent and small-group medical and dental practices (1-10 locations), plus property managers of medical office buildings. Buyers: practice owner, office manager, or property manager.",
      deal: "$1,500-$6,000 per site per month",
      tried: "Door-knocking office parks and running Google Ads."
    },
    result: {
      icp_summary: "Medical and dental practices (1-10 sites) and medical office building managers who need cleaning they can document for patients and inspectors.",
      start_here: {
        play_index: 0,
        reasoning: "Build-out permits show you new clinics months before they open, when cleaning is not yet contracted. The data is public, free and updates weekly, so one hour a week produces a steady stream of perfectly timed leads."
      },
      plays: [
        {
          name: "Build-Out Permits for New Clinics",
          signal: "Building or tenant-improvement permits filed for a dental office, medical clinic or urgent care.",
          why_it_works: "A practice building out a new suite will need a cleaning contract on day one, including a post-construction clean. You get in before any competitor knows the clinic exists.",
          where: [
            "City building permit portals and open-data sites (search work descriptions for \"dental\", \"medical\", \"clinic\")",
            "County permit search tools",
            "Search: \"tenant improvement\" dental OR medical [city] permit"
          ],
          steps: [
            "Search permits from the last 60 days with medical or dental keywords in the description.",
            "Note the address and the contractor; find the practice name from the address or contractor.",
            "Reach out to the practice owner and offer the post-construction clean as the first job.",
            "Turn the one-time clean into a recurring contract before opening day."
          ],
          message: "Hi [Name], saw the build-out permit for your new office on [Street]. Congrats. Before opening, most practices need a full post-construction clean and a recurring crew trained on clinical spaces. We do both, with cleaning logs you can show patients and inspectors. Has cleaning been sorted out yet, or still on the list?",
          next_step: "Offer a free walkthrough of the space during construction and quote the post-construction clean plus a recurring plan in one proposal.",
          effort: 2,
          payoff: 5,
          why_reps_miss: "Reps sell to practices that already exist and already have a cleaner. Permits show the ones that do not have anyone yet."
        },
        {
          name: "Medical Office Building Sales",
          signal: "A medical office building is sold, newly built or gets a new property management company.",
          why_it_works: "New owners and managers re-bid vendor contracts. One property manager can sign cleaning for common areas and introduce you to every tenant practice.",
          where: [
            "Local business journal real estate sections",
            "Commercial real estate news sites and public 'recent transactions' pages of brokerages",
            "LoopNet listings for \"medical office\" (sold or newly leased)",
            "County property records for recent sales"
          ],
          steps: [
            "Track medical office building sales and openings in your area each month.",
            "Identify the property management company and the building's property manager title.",
            "Pitch common-area cleaning plus a preferred-vendor rate for tenants.",
            "Ask for an introduction to tenants, or permission to share a tenant flyer."
          ],
          message: "Hi [Name], I saw [Building] recently changed hands. New owners often re-bid janitorial, and medical buildings need crews trained for clinical spaces, not just offices. We handle common areas and offer tenants a preferred rate. Would a walkthrough be useful while you are reviewing vendors?",
          next_step: "Do the walkthrough, then quote the common areas with a tenant program. Each tenant that signs is extra revenue from the same route.",
          effort: 3,
          payoff: 5,
          why_reps_miss: "Reps knock on individual suites. The building manager controls the lobby, the vendor list and the introductions to every practice inside."
        },
        {
          name: "Reviews That Mention Cleanliness",
          signal: "Public Google or Yelp reviews of a practice that mention a dirty waiting room, restroom or exam room.",
          why_it_works: "Patients judge clinical quality by how clean the office looks. A public cleanliness complaint is a reputation problem the owner wants solved fast.",
          where: [
            "Google Maps reviews: search the practice, then search reviews for \"dirty\", \"clean\", \"bathroom\"",
            "Yelp reviews for dentists and clinics in your area",
            "Healthgrades and Zocdoc patient comments"
          ],
          steps: [
            "Read reviews by hand on the public site. Do not scrape or collect reviewer details.",
            "Shortlist practices with a recent cleanliness mention, plus a high rating otherwise.",
            "Do not quote the review back to them. Lead with how patients judge cleanliness.",
            "Offer a free 30-minute walkthrough and a written checklist."
          ],
          message: "Hi [Name], quick question for [Practice]: do patients ever comment on how the waiting room or restrooms look? For most medical offices it is the first thing patients notice and the first thing they mention in reviews. We clean clinical spaces after hours and leave a log you can check each morning. Open to a free walkthrough?",
          next_step: "Do the walkthrough with a simple scorecard (lobby, restrooms, exam rooms, touch points). Present a fix plan and a price in the same visit.",
          effort: 2,
          payoff: 4,
          why_reps_miss: "Reps never read reviews of the prospect itself. It is a free, public list of practices with a cleaning problem."
        },
        {
          name: "DSO and Group Acquisitions",
          signal: "A dental support organization (DSO) or physician group acquires or affiliates with local practices.",
          why_it_works: "After an acquisition, the group standardizes vendors across locations. Winning the group's approval can add multiple sites at once.",
          where: [
            "DSO and group press releases and 'new locations' pages",
            "Dental and healthcare trade news covering DSO deals",
            "Practice websites that suddenly add a group logo or 'part of [Group]' footer"
          ],
          steps: [
            "List DSOs and medical groups active in your region and watch their news pages.",
            "Find the regional operations or facilities leader by title.",
            "Prove quality at 1-2 locations first (via the local office manager).",
            "Use that track record to pitch a regional contract."
          ],
          message: "Hi [Name], I noticed [Group] has added several practices in [Region] recently. When groups grow this fast, cleaning quality usually varies office to office. We service medical and dental sites with one standard and one log across every location. Would it help to pilot us at one or two offices first?",
          next_step: "Close a 60-day pilot at 1-2 sites with clear quality checks. Bring results to the regional leader to expand.",
          effort: 4,
          payoff: 5,
          why_reps_miss: "Group deals feel slow and corporate. But one 'yes' can be 5-15 sites, which is more than months of door-knocking."
        },
        {
          name: "New Office Manager Hires",
          signal: "A practice posts a job for an office manager or practice administrator.",
          why_it_works: "A new office manager reviews every vendor in their first 90 days. They want quick wins, and a better cleaner is visible to everyone.",
          where: [
            "Indeed: \"office manager\" dental OR medical [city]",
            "DentalPost and similar dental job boards",
            "The practice's own careers page"
          ],
          steps: [
            "Track office manager postings in your area weekly.",
            "Note the posting date; reach out about 30 days later when the role is likely filled.",
            "Address the new manager with a 'first 90 days' angle.",
            "Offer a no-cost cleaning audit they can present to the owner."
          ],
          message: "Hi [Name], welcome to [Practice]. New office managers often tell me cleaning is one of the first vendors they review, since patients notice it right away. We do after-hours clinical cleaning with a daily log you can check. Would a free walkthrough help as you settle in?",
          next_step: "Give the new manager a written audit they can take to the owner. You are helping them look good in their new job.",
          effort: 2,
          payoff: 3,
          why_reps_miss: "Reps call the front desk, which has no budget. The new office manager has the mandate to change things."
        },
        {
          name: "Surgery Center Accreditation Cycles",
          signal: "Ambulatory surgery centers (ASCs) and accredited clinics preparing for accreditation surveys or state inspections.",
          why_it_works: "Infection control is a core part of these surveys. Centers want vendors who document their work, and the survey date is a real deadline.",
          where: [
            "CMS public data on certified ambulatory surgical centers",
            "Accreditation bodies' public directories of accredited facilities",
            "State health department facility licensing lists"
          ],
          steps: [
            "Build a list of ASCs and accredited clinics in your service area from public directories.",
            "Find the administrator or director of nursing by title.",
            "Lead with documentation: logs, training records and checklists you provide.",
            "Offer a pre-survey environmental cleaning review."
          ],
          message: "Hi [Name], surgery center surveys put a lot of weight on infection control, and documenting the cleaning is half the battle. Our crews are trained for clinical spaces and leave logs and training records you can show surveyors. Would a pre-survey cleaning review be useful for [Center]?",
          next_step: "Run the review, deliver a written report, and propose a contract with documentation built in. The paperwork is the differentiator.",
          effort: 3,
          payoff: 4,
          why_reps_miss: "Generic cleaners avoid clinical sites because they sound complicated. That leaves the highest-paying segment under-served."
        }
      ]
    }
  }
];
