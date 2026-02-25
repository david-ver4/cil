// Organizations data - All 10 San Francisco faith-based nonprofits with complete details

const organizations = [
    {
        id: 1, name: "Grace Community Church", type: "Faith-Based Church", avatar: "GC",
        mission: "Serving the Mission District through food distribution, housing assistance, and spiritual care.",
        communityProfile: "Grace Community Church has been a cornerstone of the Mission District for over 25 years, building deep relationships with residents and fellow organizations. We believe in walking alongside our neighbors with humility and compassion, meeting both physical and spiritual needs. Our ministries are grounded in prayer, partnership, and persistent presence in the community.",
        contact: "connect@gracecommunitysf.org", phone: "(415) 555-0123", website: "www.gracecommunitysf.org",
        whatsapp: "14155550123", // WhatsApp number
        preferredContact: ["whatsapp", "email", "phone"], // Preference order
        location: "1450 Valencia Street, Mission District", lat: 37.7506, lng: -122.4219,
        schedule: {"Monday": "9am-5pm", "Tuesday": "9am-5pm", "Wednesday": "9am-8pm", "Thursday": "9am-5pm", "Friday": "9am-3pm", "Saturday": "Closed", "Sunday": "8am-1pm"},
        upcomingEvents: [
            {date: "Feb 5, 2026", title: "Community Food Distribution"},
            {date: "Feb 12, 2026", title: "Housing Rights Workshop"},
            {date: "Feb 19, 2026", title: "Prayer & Worship Night"}
        ],
        scheduledMeetings: [
            {date: "Feb 3, 2026", time: "2:00 PM", with: "Covenant Housing Ministry", purpose: "Partnership Planning"},
            {date: "Feb 10, 2026", time: "10:00 AM", with: "Kingdom Collaborative Fund", purpose: "Grant Proposal Discussion"},
            {date: "Feb 17, 2026", time: "3:30 PM", with: "Shepherd's Senior Care", purpose: "Meal Delivery Coordination"}
        ],
        offers: [
            "General operating support - Fiscal sponsorship and administrative assistance",
            "Meeting & event space - 200-seat sanctuary + 6 classrooms available",
            "Volunteer coordination - 150+ active volunteer network",
            "Community relationships - 25+ years of Mission District presence",
            "Food distribution - Weekly service for 300+ families",
            "Translation services - Spanish/English bilingual staff"
        ],
        needs: [
            "Project funding - $50K needed for housing assistance expansion",
            "HR consulting - Staff development and retention strategies",
            "Marketing support - Website redesign and social media management",
            "Volunteer drivers - 10 additional drivers for meal delivery",
            "Grant writing - Support with federal funding applications"
        ],
        impactStats: {peopleServed: "2,500+", volunteers: "150", partnersActive: "8"},
        partners: [{id: 2, strength: "strong", type: "Partnership"}, {id: 8, strength: "medium", type: "Referral"}]
    },
    {
        id: 2, name: "Lighthouse Youth Ministry", type: "Faith-Based Youth", avatar: "LY",
        mission: "Empowering at-risk youth through mentorship, education support, and faith formation.",
        communityProfile: "Lighthouse Youth Ministry creates safe spaces where young people can discover their potential, build meaningful relationships, and develop as leaders. We focus on holistic youth development - academic support, character formation, career readiness, and spiritual growth. Every teen deserves to be seen, known, and equipped for a thriving future.",
        contact: "youth@lighthousesf.org", phone: "(415) 555-0124", website: "www.lighthouseyouth.org",
        location: "789 Market Street, SOMA", lat: 37.7858, lng: -122.4064,
        schedule: {"Monday": "2pm-8pm", "Tuesday": "2pm-8pm", "Wednesday": "2pm-8pm", "Thursday": "2pm-8pm", "Friday": "2pm-10pm", "Saturday": "10am-4pm", "Sunday": "Closed"},
        upcomingEvents: [
            {date: "Feb 8, 2026", title: "Teen Leadership Summit"},
            {date: "Feb 15, 2026", title: "College Prep Workshop"},
            {date: "Feb 22, 2026", title: "Youth Worship Night"}
        ],
        scheduledMeetings: [
            {date: "Feb 5, 2026", time: "3:30 PM", with: "Kingdom Business Network", purpose: "Youth Entrepreneurship Program"},
            {date: "Feb 12, 2026", time: "11:00 AM", with: "Grace Community Church", purpose: "Volunteer Coordination"},
            {date: "Feb 19, 2026", time: "4:00 PM", with: "Faithworks Job Training", purpose: "Career Readiness Partnership"}
        ],
        offers: [
            "Youth mentoring - 1-on-1 and group mentorship for ages 13-19",
            "Leadership development - Teen leadership training and youth councils",
            "Academic tutoring - Homework help and college prep support",
            "Safe spaces - After-school drop-in center with activities",
            "Life skills training - Financial literacy, conflict resolution, career prep"
        ],
        needs: [
            "Seed funding - $30K for program expansion into East Bay",
            "Technology tools - 20 laptops for homework lab",
            "Curriculum materials - Leadership and life skills resources",
            "Part-time staff - Youth counselor (10 hrs/week)",
            "Professional mentors - Tech and business professionals"
        ],
        impactStats: {peopleServed: "300+", volunteers: "45", partnersActive: "5"},
        partners: [{id: 1, strength: "strong", type: "Partnership"}, {id: 7, strength: "medium", type: "Mentorship"}]
    },
    {
        id: 3, name: "Covenant Housing Ministry", type: "Faith-Based Housing", avatar: "CH",
        mission: "Providing transitional housing and wraparound services for homeless families.",
        communityProfile: "Covenant Housing Ministry believes every person is made in God's image and deserves dignity, safety, and a path to stability. We provide not just housing, but comprehensive support - case management, job placement, legal aid, counseling, and community. Our goal is long-term housing stability and family flourishing.",
        contact: "hope@covenanthousing.org", phone: "(415) 555-0125", website: "www.covenanthousing.org",
        whatsapp: "14155550125",
        preferredContact: ["whatsapp", "phone", "email"],
        location: "567 Eddy Street, Tenderloin", lat: 37.7838, lng: -122.4138,
        schedule: {"Monday": "8am-6pm", "Tuesday": "8am-6pm", "Wednesday": "8am-6pm", "Thursday": "8am-6pm", "Friday": "8am-6pm", "Saturday": "9am-2pm", "Sunday": "Closed"},
        upcomingEvents: [
            {date: "Feb 3, 2026", title: "Housing Rights Forum"},
            {date: "Feb 10, 2026", title: "Family Support Night"},
            {date: "Feb 20, 2026", title: "Community Resource Fair"}
        ],
        scheduledMeetings: [
            {date: "Feb 3, 2026", time: "2:00 PM", with: "Grace Community Church", purpose: "Food Distribution Partnership"},
            {date: "Feb 17, 2026", time: "1:00 PM", with: "Justice & Mercy Legal Aid", purpose: "Legal Services Collaboration"},
            {date: "Feb 20, 2026", time: "11:30 AM", with: "Mercy Mobile Ministry", purpose: "Mental Health Support"}
        ],
        offers: [
            "Transitional housing - 25 family units with 6-18 month programs",
            "Case management - Individualized support plans for each family",
            "Job placement assistance - Resume help, interview prep, employer connections",
            "Legal advocacy - Housing rights, benefits enrollment, documentation",
            "Family counseling - Parenting support and family strengthening"
        ],
        needs: [
            "Operating support - $100K annual gap for program sustainability",
            "Pro bono legal services - 10 hours/week for tenant advocacy",
            "Childcare support - On-site care during parent job searches",
            "Donor connections - Individual and foundation funders",
            "Furniture donations - Beds, tables, household items"
        ],
        impactStats: {peopleServed: "125", volunteers: "30", partnersActive: "4"},
        partners: [{id: 9, strength: "strong", type: "Partnership"}, {id: 10, strength: "strong", type: "Funding"}]
    },
    {
        id: 4, name: "Creation Care Fellowship", type: "Faith-Based Environmental", avatar: "CC",
        mission: "Urban gardening and environmental stewardship as expressions of worship.",
        communityProfile: "Creation Care Fellowship sees environmental stewardship as an act of worship and neighbor love. Through urban gardens, we create spaces for community connection, food justice, and creation care education. We believe caring for God's earth and caring for people are inseparable parts of faithful witness.",
        contact: "grow@creationcaresf.org", phone: "(415) 555-0126", website: "www.creationcaresf.org",
        location: "2340 Judah Street, Sunset District", lat: 37.7603, lng: -122.4801,
        schedule: {"Monday": "Closed", "Tuesday": "10am-4pm", "Wednesday": "10am-4pm", "Thursday": "10am-4pm", "Friday": "10am-4pm", "Saturday": "9am-5pm", "Sunday": "12pm-4pm"},
        upcomingEvents: [
            {date: "Feb 6, 2026", title: "Community Garden Workday"},
            {date: "Feb 13, 2026", title: "Creation Care Workshop"},
            {date: "Feb 27, 2026", title: "Farm-to-Table Dinner"}
        ],
        scheduledMeetings: [
            {date: "Feb 9, 2026", time: "3:00 PM", with: "Kingdom Collaborative Fund", purpose: "Grant Application Review"},
            {date: "Feb 24, 2026", time: "1:00 PM", with: "Grace Community Church", purpose: "Garden Collaboration"}
        ],
        offers: [
            "Garden space - 3 community garden sites available for partnerships",
            "Environmental education - Workshops on composting, water conservation, native plants",
            "Volunteer programs - Weekly workdays with 50+ regular volunteers",
            "Fresh produce - Donation of organic vegetables to food banks",
            "Community events - Quarterly farm-to-table dinners and seasonal celebrations"
        ],
        needs: [
            "Program funding - $25K for garden expansion and tools",
            "Marketing support - Newsletter and social media strategy",
            "Volunteer coordinators - 1-2 people to organize workday logistics",
            "Gardening equipment - Tools, irrigation supplies, compost bins",
            "Workshop facilitators - Master gardeners for education programs"
        ],
        impactStats: {peopleServed: "450+", volunteers: "80", partnersActive: "3"},
        partners: [{id: 1, strength: "medium", type: "Collaboration"}, {id: 10, strength: "weak", type: "Funding"}]
    },
    {
        id: 5, name: "Faithworks Job Training", type: "Faith-Based Workforce", avatar: "FW",
        mission: "Equipping the underemployed with job skills and vocational guidance.",
        communityProfile: "Faithworks believes work is part of what it means to be human - it provides dignity, purpose, and the ability to contribute to community. We come alongside jobseekers with training, encouragement, and connections. Our holistic approach addresses both skills gaps and barriers like transportation, childcare, and confidence.",
        contact: "jobs@faithworkssf.org", phone: "(415) 555-0127", website: "www.faithworkssf.org",
        location: "1234 Third Street, Bayview-Hunters Point", lat: 37.7294, lng: -122.3892,
        schedule: {"Monday": "9am-5pm", "Tuesday": "9am-5pm", "Wednesday": "9am-5pm", "Thursday": "9am-7pm", "Friday": "9am-5pm", "Saturday": "Closed", "Sunday": "Closed"},
        upcomingEvents: [
            {date: "Feb 4, 2026", title: "Job Fair & Networking"},
            {date: "Feb 11, 2026", title: "Resume Writing Workshop"},
            {date: "Feb 18, 2026", title: "Interview Skills Training"}
        ],
        scheduledMeetings: [
            {date: "Feb 6, 2026", time: "10:30 AM", with: "Kingdom Business Network", purpose: "Employer Partnerships"},
            {date: "Feb 13, 2026", time: "2:00 PM", with: "Kingdom Business Network", purpose: "Business Skills Training"},
            {date: "Feb 20, 2026", time: "2:30 PM", with: "Covenant Housing Ministry", purpose: "Job Placement Services"}
        ],
        offers: [
            "Job readiness training - 6-week certificate program",
            "Career counseling - One-on-one coaching and career planning",
            "Resume & interview prep - Professional development workshops",
            "Employer connections - Network of 50+ hiring partners",
            "Job placement - Direct referrals and follow-up support"
        ],
        needs: [
            "Corporate partnerships - Companies willing to hire program graduates",
            "Curriculum materials - Updated job training resources",
            "Industry mentors - Professionals for mock interviews and networking",
            "Computer equipment - 15 desktop computers for training lab",
            "Transportation stipends - Support for job interviews and first weeks"
        ],
        impactStats: {peopleServed: "850+", volunteers: "25", partnersActive: "6"},
        partners: [{id: 3, strength: "medium", type: "Referral"}, {id: 7, strength: "strong", type: "Partnership"}]
    },
    {
        id: 6, name: "Mercy Mobile Ministry", type: "Faith-Based Healthcare", avatar: "MM",
        mission: "Mobile counseling and mental health services across SF neighborhoods.",
        communityProfile: "Mercy Mobile Ministry brings professional mental health care to communities that face barriers to access. We integrate faith-sensitive counseling with evidence-based therapeutic practices. Our mobile model meets people where they are - in their neighborhoods, churches, and community centers. Everyone deserves compassionate, quality mental health support.",
        contact: "care@mercymobilesf.org", phone: "(415) 555-0128", website: "www.mercymobilesf.org",
        location: "890 Howard Street, SOMA", lat: 37.7821, lng: -122.4026,
        schedule: {"Monday": "8am-8pm", "Tuesday": "8am-8pm", "Wednesday": "8am-8pm", "Thursday": "8am-8pm", "Friday": "8am-6pm", "Saturday": "10am-2pm", "Sunday": "Closed"},
        upcomingEvents: [
            {date: "Feb 7, 2026", title: "Mental Health Awareness Day"},
            {date: "Feb 14, 2026", title: "Counselor Training"},
            {date: "Feb 21, 2026", title: "Trauma-Informed Care Workshop"}
        ],
        scheduledMeetings: [
            {date: "Feb 8, 2026", time: "9:00 AM", with: "Kingdom Collaborative Fund", purpose: "Program Funding"},
            {date: "Feb 19, 2026", time: "4:00 PM", with: "Covenant Housing Ministry", purpose: "Resident Mental Health Services"},
            {date: "Feb 26, 2026", time: "10:30 AM", with: "Lighthouse Youth Ministry", purpose: "Youth Counseling Partnership"}
        ],
        offers: [
            "Mobile counseling - Services delivered at partner locations",
            "Crisis intervention - 24/7 hotline and emergency response",
            "Trauma-informed care - Specialized PTSD and trauma therapy",
            "Group therapy - Support groups for various issues",
            "Provider training - Trauma-informed care workshops for staff"
        ],
        needs: [
            "Licensed counselors - LCSWs or LMFTs (part-time)",
            "Mobile equipment - Tablets and secure telehealth setup",
            "Insurance navigation - Billing and credentialing support",
            "Volunteer therapists - Pro bono hours for uninsured clients",
            "Office space - 2-3 private counseling rooms for rent"
        ],
        impactStats: {peopleServed: "600+", volunteers: "20", partnersActive: "4"},
        partners: [{id: 3, strength: "medium", type: "Service"}, {id: 10, strength: "medium", type: "Funding"}]
    },
    {
        id: 7, name: "Kingdom Business Network", type: "Faith-Based Business", avatar: "KB",
        mission: "Supporting Christian entrepreneurs through mentorship and resources.",
        communityProfile: "Kingdom Business Network believes business can be a force for good and a platform for mission. We support entrepreneurs who want to create jobs, serve customers excellently, and contribute to community flourishing. Through peer learning, mentorship, and connections, we help business owners grow in both skill and kingdom impact.",
        contact: "connect@kingdombusinesssf.org", phone: "(415) 555-0129", website: "www.kingdombusiness.org",
        location: "2100 Third Street, Dogpatch", lat: 37.7577, lng: -122.3882,
        schedule: {"Monday": "9am-6pm", "Tuesday": "9am-6pm", "Wednesday": "9am-6pm", "Thursday": "9am-6pm", "Friday": "9am-4pm", "Saturday": "Closed", "Sunday": "Closed"},
        upcomingEvents: [
            {date: "Feb 10, 2026", title: "Entrepreneur Meetup"},
            {date: "Feb 17, 2026", title: "Business Plan Workshop"},
            {date: "Feb 24, 2026", title: "Pitch Night"}
        ],
        scheduledMeetings: [
            {date: "Feb 5, 2026", time: "3:30 PM", with: "Lighthouse Youth Ministry", purpose: "Youth Entrepreneurship"},
            {date: "Feb 6, 2026", time: "10:30 AM", with: "Faithworks Job Training", purpose: "Employer Partnerships"},
            {date: "Feb 13, 2026", time: "11:00 AM", with: "Faithworks Job Training", purpose: "Business Skills Training"}
        ],
        offers: [
            "Business mentorship - 1-on-1 coaching with experienced entrepreneurs",
            "Peer learning - Monthly cohorts and mastermind groups",
            "Strategic planning - Business model development and planning",
            "Fundraising advice - Investor connections and pitch coaching",
            "Network access - Connections to customers, partners, advisors"
        ],
        needs: [
            "Investor connections - Angel investors and impact capital sources",
            "Legal services - Pro bono support with contracts and incorporation",
            "Marketing expertise - Brand development and digital marketing",
            "Coworking space - Affordable office space for early-stage ventures",
            "Accounting support - Bookkeeping and tax preparation resources"
        ],
        impactStats: {peopleServed: "200+", volunteers: "35", partnersActive: "7"},
        partners: [{id: 2, strength: "medium", type: "Mentorship"}, {id: 5, strength: "strong", type: "Partnership"}]
    },
    {
        id: 8, name: "Shepherd's Senior Care", type: "Faith-Based Elder Care", avatar: "SS",
        mission: "Comprehensive senior services including meals, transportation, and companionship.",
        communityProfile: "Shepherd's Senior Care honors our elders as beloved image-bearers who have wisdom, dignity, and purpose. We combat isolation and vulnerability by providing practical services wrapped in genuine relationship. From meal delivery to medical appointments to simply sharing a cup of tea - we walk alongside seniors so they can age with grace and community.",
        contact: "care@shepherdsseniorsf.org", phone: "(415) 555-0130", website: "www.shepherdssenior.org",
        location: "4567 Geary Boulevard, Richmond District", lat: 37.7808, lng: -122.4634,
        schedule: {"Monday": "7am-7pm", "Tuesday": "7am-7pm", "Wednesday": "7am-7pm", "Thursday": "7am-7pm", "Friday": "7am-7pm", "Saturday": "8am-4pm", "Sunday": "8am-12pm"},
        upcomingEvents: [
            {date: "Feb 9, 2026", title: "Senior Lunch Program"},
            {date: "Feb 16, 2026", title: "Health Screening Day"},
            {date: "Feb 23, 2026", title: "Bingo & Fellowship"}
        ],
        scheduledMeetings: [
            {date: "Feb 11, 2026", time: "10:00 AM", with: "Grace Community Church", purpose: "Meal Distribution"},
            {date: "Feb 17, 2026", time: "3:30 PM", with: "Grace Community Church", purpose: "Volunteer Coordination"}
        ],
        offers: [
            "Meal delivery - Hot meals delivered 5 days/week to homebound seniors",
            "Transportation - Medical appointments, grocery shopping, errands",
            "Companionship visits - Weekly friendly visitor program",
            "Activity programs - Bingo, art class, exercise groups",
            "Care coordination - Help navigating healthcare and social services"
        ],
        needs: [
            "Volunteer drivers - 15-20 additional drivers for expanded service area",
            "Meal sponsors - $500/month sponsors for meal program costs",
            "Healthcare partnerships - Partnerships with clinics and home health",
            "Van maintenance - Funding for vehicle repairs and insurance",
            "Activity coordinators - Volunteers to lead programs and activities"
        ],
        impactStats: {peopleServed: "350+", volunteers: "60", partnersActive: "2"},
        partners: [{id: 1, strength: "medium", type: "Referral"}]
    },
    {
        id: 9, name: "Justice & Mercy Legal Aid", type: "Faith-Based Legal", avatar: "JM",
        mission: "Pro bono legal services for immigrants and the vulnerable.",
        communityProfile: "Justice & Mercy Legal Aid pursues biblical justice through law. We provide free legal representation to those who cannot afford it - immigrants facing deportation, families navigating custody battles, individuals experiencing housing discrimination. We see every client as a person of immense worth, and we fight for their rights with compassion and excellence.",
        contact: "advocate@justicemercysf.org", phone: "(415) 555-0131", website: "www.justicemercysf.org",
        location: "1155 Market Street, Civic Center", lat: 37.7790, lng: -122.4134,
        schedule: {"Monday": "9am-5pm", "Tuesday": "9am-5pm", "Wednesday": "9am-7pm", "Thursday": "9am-5pm", "Friday": "9am-5pm", "Saturday": "Closed", "Sunday": "Closed"},
        upcomingEvents: [
            {date: "Feb 11, 2026", title: "Free Legal Clinic"},
            {date: "Feb 18, 2026", title: "Immigration Rights Workshop"},
            {date: "Feb 25, 2026", title: "Know Your Rights Training"}
        ],
        scheduledMeetings: [
            {date: "Feb 17, 2026", time: "1:00 PM", with: "Covenant Housing Ministry", purpose: "Legal Services Partnership"},
            {date: "Feb 25, 2026", time: "3:00 PM", with: "Covenant Housing Ministry", purpose: "Housing Rights Training"}
        ],
        offers: [
            "Immigration legal services - DACA, asylum, family reunification",
            "Housing advocacy - Tenant rights, eviction defense",
            "Family law - Custody, domestic violence restraining orders",
            "Know Your Rights training - Community education workshops",
            "Policy advocacy - Legislative advocacy for vulnerable populations"
        ],
        needs: [
            "Pro bono attorneys - Licensed lawyers for case coverage",
            "Translators - Spanish, Mandarin, Tagalog interpreters",
            "Operating support - $75K gap in annual budget",
            "Office space - Additional consultation rooms needed",
            "Legal research - Law student volunteers for case research"
        ],
        impactStats: {peopleServed: "1,200+", volunteers: "40", partnersActive: "3"},
        partners: [{id: 3, strength: "strong", type: "Partnership"}]
    },
    {
        id: 10, name: "Kingdom Collaborative Fund", type: "Faith-Based Funder", avatar: "KC",
        mission: "Funding collaborative faith-based initiatives across SF.",
        communityProfile: "Kingdom Collaborative Fund invests in Kingdom work that centers humility, relationship, and collaboration. We believe the most effective ministry happens when organizations work together rather than competing. Our funding priorities include holistic community development, cross-sector partnerships, and initiatives that address root causes, not just symptoms.",
        contact: "grants@kingdomcollab.org", phone: "(415) 555-0132", website: "www.kingdomcollab.org",
        location: "345 California Street, Financial District", lat: 37.7930, lng: -122.4011,
        schedule: {"Monday": "9am-5pm", "Tuesday": "9am-5pm", "Wednesday": "9am-5pm", "Thursday": "9am-5pm", "Friday": "9am-4pm", "Saturday": "Closed", "Sunday": "Closed"},
        upcomingEvents: [
            {date: "Feb 14, 2026", title: "Grant Info Session"},
            {date: "Feb 21, 2026", title: "Funder Collaborative Meeting"},
            {date: "Feb 28, 2026", title: "Impact Stories Gathering"}
        ],
        scheduledMeetings: [
            {date: "Feb 8, 2026", time: "9:00 AM", with: "Mercy Mobile Ministry", purpose: "Program Funding Review"},
            {date: "Feb 9, 2026", time: "3:00 PM", with: "Creation Care Fellowship", purpose: "Grant Application"},
            {date: "Feb 10, 2026", time: "10:00 AM", with: "Grace Community Church", purpose: "Funding Proposal"},
            {date: "Feb 14, 2026", time: "2:00 PM", with: "Covenant Housing Ministry", purpose: "Multi-Year Grant Discussion"}
        ],
        offers: [
            "Operating grants - General support grants from $10K-$50K",
            "Project funding - Specific program or initiative grants",
            "Capacity building - Organizational development and strategic planning",
            "Convening - Quarterly gatherings for learning and connection",
            "Technical assistance - Grantee support beyond just funding"
        ],
        needs: [
            "Grant applicants - Organizations doing collaborative Kingdom work",
            "Impact evaluation - Partners for measuring collective impact",
            "Collaboration opportunities - Multi-org initiatives to fund",
            "Story collection - Help documenting grantee impact stories",
            "Fundraising - Growing the endowment and donor base"
        ],
        impactStats: {peopleServed: "N/A", volunteers: "15", partnersActive: "12"},
        partners: [{id: 3, strength: "strong", type: "Funding"}, {id: 4, strength: "weak", type: "Funding"}, {id: 6, strength: "medium", type: "Funding"}]
    }
];

// Conversation threads with messages
const conversations = [
    {
        id: 1, orgId: 3, orgName: "Covenant Housing Ministry", orgAvatar: "CH", orgType: "Faith-Based Housing",
        lastMessage: "That sounds perfect! Let's schedule for next Tuesday.", lastTime: "10:45 AM", unread: true,
        messages: [
            {id: 1, type: "received", content: "Hi! Thanks for connecting. We're really interested in partnering with Grace Community on food distribution for our transitional housing families.", timestamp: "Yesterday 2:30 PM", sender: "Sarah Martinez"},
            {id: 2, type: "sent", content: "That's wonderful! We've been looking to expand our reach to families in transitional housing. How many families are you currently serving?", timestamp: "Yesterday 3:15 PM"},
            {id: 3, type: "received", content: "We currently have 25 families across three facilities. Most need consistent meal support 5-6 days a week.", timestamp: "Yesterday 4:00 PM", sender: "Sarah Martinez"},
            {id: 4, type: "sent", content: "We can definitely support that! Our Wednesday and Friday distributions could include prepared meal kits. Would it work to set up a weekly pickup schedule?", timestamp: "Yesterday 4:30 PM"},
            {id: 5, type: "received", content: "That sounds perfect! Let's schedule for next Tuesday.", timestamp: "Today 10:45 AM", sender: "Sarah Martinez"}
        ]
    },
    {
        id: 2, orgId: 2, orgName: "Lighthouse Youth Ministry", orgAvatar: "LY", orgType: "Faith-Based Youth",
        lastMessage: "We'd love to! Our teens would benefit so much from your mentorship program.", lastTime: "Yesterday", unread: true,
        messages: [
            {id: 1, type: "received", content: "Hi there! I heard about your work with community meals and thought our youth might benefit from volunteering opportunities. Could we discuss partnership options?", timestamp: "2 days ago 11:00 AM", sender: "Marcus Johnson"},
            {id: 2, type: "sent", content: "Absolutely! We're always looking for youth volunteers. It's a great way for them to learn about service and give back. How many youth are you working with?", timestamp: "2 days ago 2:30 PM"},
            {id: 3, type: "received", content: "We currently have about 30 active teens in our program, ages 14-18. Most are looking for meaningful ways to engage with the community.", timestamp: "2 days ago 3:00 PM", sender: "Marcus Johnson"},
            {id: 4, type: "sent", content: "Perfect! We could use help with meal prep on Wednesdays and distribution on Fridays. We'd also love to offer leadership roles to interested youth.", timestamp: "Yesterday 9:00 AM"},
            {id: 5, type: "received", content: "We'd love to! Our teens would benefit so much from your mentorship program.", timestamp: "Yesterday 11:30 AM", sender: "Marcus Johnson"}
        ]
    },
    {
        id: 3, orgId: 10, orgName: "Kingdom Collaborative Fund", orgAvatar: "KC", orgType: "Faith-Based Funder",
        lastMessage: "Thanks! Looking forward to reviewing your proposal.", lastTime: "3 days ago", unread: false,
        messages: [
            {id: 1, type: "received", content: "Hello! We're impressed with the work Grace Community is doing in the Mission District. We'd like to discuss funding opportunities for your housing support program.", timestamp: "1 week ago", sender: "Jennifer Kim"},
            {id: 2, type: "sent", content: "Thank you so much! We'd be very interested in discussing funding. Our housing program has grown significantly and we need support to sustain it.", timestamp: "1 week ago"},
            {id: 3, type: "received", content: "Could you send over a brief proposal outlining your housing program scope, budget, and impact metrics for the past year?", timestamp: "5 days ago", sender: "Jennifer Kim"},
            {id: 4, type: "sent", content: "Absolutely! I'll put together a proposal this week and send it over by Friday.", timestamp: "4 days ago"},
            {id: 5, type: "received", content: "Thanks! Looking forward to reviewing your proposal.", timestamp: "3 days ago", sender: "Jennifer Kim"}
        ]
    }
];

// Global variables
let currentOrg = null;
let currentConversation = null;
let currentView = 'explore';
let map = null;
let markers = {};
let canvas, ctx, nodes = [], hoveredNode = null;

const colors = { faith: '#764ba2' };