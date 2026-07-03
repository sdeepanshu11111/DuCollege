import type {
  Notice,
  Course,
  Faculty,
  Department,
  CalendarEvent,
  DownloadItem,
  FAQ,
  Volunteer,
} from "./types";

// ─── Notices ───────────────────────────────────────────────────
export const MOCK_NOTICES: Notice[] = [
  {
    id: "n1",
    title: "Admission Open for B.A. Programme 2026-27",
    category: "admissions",
    date: "2026-07-01",
    summary:
      "Applications are invited for admission to B.A. Programme for the academic year 2026-27. Last date to apply is 31st July 2026.",
    content:
      "PGDAV College (Evening) invites applications for admission to B.A. Programme for the academic year 2026-27. Eligible candidates can apply through the University of Delhi admission portal. The college offers seats in various combinations under B.A. Programme. Last date to apply: 31st July 2026.",
    isImportant: true,
    tags: ["admission", "ba-programme", "2026-27"],
  },
  {
    id: "n2",
    title: "End Semester Examination Schedule – July 2026",
    category: "examinations",
    date: "2026-06-28",
    summary:
      "The detailed datesheet for End Semester Examinations has been released. Examinations commence from 15th July 2026.",
    content:
      "The University of Delhi has released the detailed datesheet for End Semester Examinations July 2026. Students are advised to download their admit cards from the university portal. Examinations will commence from 15th July 2026.",
    pdfUrl: "#",
    isImportant: true,
    tags: ["exam", "datesheet", "july-2026"],
  },
  {
    id: "n3",
    title: "Summer Vacation: 20th June – 14th July 2026",
    category: "academic",
    date: "2026-06-15",
    summary:
      "The college will remain closed for summer vacation from 20th June to 14th July 2026.",
    content:
      "It is notified for the information of all students and staff that the college will remain closed for Summer Vacation from 20th June 2026 to 14th July 2026. Regular classes will resume from 15th July 2026.",
    isImportant: false,
    tags: ["vacation", "summer", "holiday"],
  },
  {
    id: "n4",
    title: "Annual Cultural Festival 'Utkarsh 2026' Registration Open",
    category: "events",
    date: "2026-06-10",
    summary:
      "Register now for the Annual Cultural Festival Utkarsh 2026. Events include dance, music, debate, and more.",
    content:
      "Team Believe is proud to announce that registrations are now open for the Annual Cultural Festival 'Utkarsh 2026'. Events include: Solo Dance, Group Dance, Solo Singing, Band Competition, Debate, Quiz, Photography, and more. Register via the link below.",
    isImportant: false,
    tags: ["cultural", "festival", "utkarsh"],
  },
  {
    id: "n5",
    title: "National Scholarship Portal – Last Date Extended",
    category: "scholarships",
    date: "2026-06-05",
    summary:
      "The last date for applying through the National Scholarship Portal has been extended to 30th June 2026.",
    content:
      "Students belonging to SC/ST/OBC/Minority categories are informed that the last date for applying through the National Scholarship Portal (NSP) has been extended to 30th June 2026. Students are advised to apply at the earliest.",
    isImportant: true,
    tags: ["scholarship", "nsp", "sc", "st", "obc"],
  },
  {
    id: "n6",
    title: "Campus Placement Drive by Infosys – July 2026",
    category: "placements",
    date: "2026-06-01",
    summary:
      "Infosys is conducting a campus placement drive for final year B.Com and BBA students on 20th July 2026.",
    content:
      "Infosys will be conducting a campus placement drive for final year B.Com (Hons) and BBA students. Eligible students must register by 10th July 2026. The drive will be held on campus on 20th July 2026.",
    isImportant: false,
    tags: ["placement", "infosys", "campus"],
  },
  {
    id: "n7",
    title: "Library Timing Change for Examination Period",
    category: "circulars",
    date: "2026-06-25",
    summary:
      "The college library will operate from 2:00 PM to 9:00 PM during the examination period starting 1st July 2026.",
    content:
      "It is notified that during the examination period (1st July – 30th July 2026), the college library will remain open from 2:00 PM to 9:00 PM on all working days. Students are encouraged to make use of the reading room facilities.",
    isImportant: false,
    tags: ["library", "timing", "exam"],
  },
  {
    id: "n8",
    title: "Internal Assessment Marks Display – Semester IV",
    category: "academic",
    date: "2026-06-20",
    summary:
      "Internal assessment marks for Semester IV have been displayed. Students may raise discrepancies within 3 days.",
    content:
      "The internal assessment marks for Semester IV students have been displayed on the college notice board and website. Students who wish to raise discrepancies may contact their respective departments within 3 working days from the date of this notice.",
    isImportant: true,
    tags: ["internal-assessment", "semester-iv", "marks"],
  },
];

// ─── Courses ───────────────────────────────────────────────────
export const MOCK_COURSES: Course[] = [
  {
    id: "c1",
    slug: "ba-programme",
    name: "B.A. Programme",
    department: "Arts",
    duration: "3 Years (6 Semesters)",
    eligibility:
      "Passed 12th from a recognized board with minimum 45% aggregate (40% for SC/ST/PwD).",
    overview:
      "The B.A. Programme is a versatile undergraduate degree that allows students to study multiple disciplines. It includes courses from Humanities, Social Sciences, and Languages, providing a broad-based liberal education.",
    semesters: [
      { number: 1, subjects: ["English-A", "Hindi-A", "History of India", "Political Science", "Environmental Studies"] },
      { number: 2, subjects: ["English-B", "Hindi-B", "Modern Indian History", "Indian Government & Politics", "Mathematical Ability"] },
      { number: 3, subjects: ["English-C", "Hindi-C", "World History", "Comparative Politics", "Elective-I"] },
      { number: 4, subjects: ["English-D", "Hindi-D", "Contemporary India", "Public Administration", "Elective-II"] },
      { number: 5, subjects: ["Discipline Elective-I", "Discipline Elective-II", "Skill Enhancement Course-I", "Generic Elective-I"] },
      { number: 6, subjects: ["Discipline Elective-III", "Discipline Elective-IV", "Skill Enhancement Course-II", "Generic Elective-II"] },
    ],
    importantLinks: [
      { label: "DU Admission Portal", url: "https://admission.uod.ac.in" },
      { label: "Syllabus PDF", url: "#" },
    ],
  },
  {
    id: "c2",
    slug: "bcom-honours",
    name: "B.Com (Honours)",
    department: "Commerce",
    duration: "3 Years (6 Semesters)",
    eligibility:
      "Passed 12th with Commerce stream from a recognized board with minimum 50% aggregate.",
    overview:
      "B.Com (Honours) is a comprehensive commerce degree covering Accounting, Finance, Taxation, Business Law, Economics, and Management. It prepares students for careers in accounting, banking, and corporate finance.",
    semesters: [
      { number: 1, subjects: ["Financial Accounting-I", "Business Organisation", "Money & Financial System", "Micro Economics", "English/MIL"] },
      { number: 2, subjects: ["Financial Accounting-II", "Business Laws", "Corporate Accounting-I", "Macro Economics", "English/MIL"] },
      { number: 3, subjects: ["Corporate Accounting-II", "Income Tax Law & Practice", "Business Mathematics", "Management Principles", "Elective"] },
      { number: 4, subjects: ["Cost Accounting", "Computer Application in Business", "Indian Economy", "Business Statistics", "Elective"] },
      { number: 5, subjects: ["Auditing & Corporate Governance", "Principles of Marketing", "Goods & Services Tax", "Elective", "SEC"] },
      { number: 6, subjects: ["Financial Management", "Entrepreneurship", "Elective", "Elective", "SEC"] },
    ],
    importantLinks: [
      { label: "DU Admission Portal", url: "https://admission.uod.ac.in" },
      { label: "Syllabus PDF", url: "#" },
    ],
  },
  {
    id: "c3",
    slug: "ba-honours-hindi",
    name: "B.A. (Hons.) Hindi",
    department: "Hindi",
    duration: "3 Years (6 Semesters)",
    eligibility:
      "Passed 12th with Hindi as one of the subjects from a recognized board with minimum 45% aggregate.",
    overview:
      "B.A. (Hons.) Hindi provides an in-depth study of Hindi literature, grammar, linguistics, and literary criticism. The course covers classical, medieval, and modern Hindi literature, preparing students for careers in teaching, journalism, and civil services.",
    semesters: [
      { number: 1, subjects: ["Hindi Sahitya ka Itihas (Aadikal)", "Hindi Kahani", "General Hindi", "GE-I", "AECC"] },
      { number: 2, subjects: ["Hindi Sahitya ka Itihas (Bhaktikal)", "Hindi Kavita (Aadikal-Ritikal)", "Bhasha Vigyan", "GE-II", "AECC"] },
      { number: 3, subjects: ["Hindi Sahitya ka Itihas (Aadhunik Kal)", "Hindi Upanyas", "Prayojanmoolak Hindi", "GE-III", "SEC"] },
      { number: 4, subjects: ["Hindi Kavita (Aadhunik Kal)", "Hindi Natak", "Patrakarita", "GE-IV", "SEC"] },
      { number: 5, subjects: ["Hindi Aalochna", "Nibandh Tatha Anya Gadya Vidhayen", "DSE-I", "DSE-II"] },
      { number: 6, subjects: ["Shodh Pravidhi", "Hindi Sahitya ka Vaishvik Paridrishya", "DSE-III", "DSE-IV"] },
    ],
    importantLinks: [
      { label: "DU Admission Portal", url: "https://admission.uod.ac.in" },
    ],
  },
  {
    id: "c4",
    slug: "ba-honours-political-science",
    name: "B.A. (Hons.) Political Science",
    department: "Political Science",
    duration: "3 Years (6 Semesters)",
    eligibility:
      "Passed 12th from a recognized board with minimum 50% aggregate.",
    overview:
      "B.A. (Hons.) Political Science offers a comprehensive study of political theory, Indian politics, comparative government, international relations, and public administration. It is ideal preparation for UPSC, law, journalism, and policy research careers.",
    semesters: [
      { number: 1, subjects: ["Understanding Political Theory", "Constitutional Government in India", "GE-I", "AECC"] },
      { number: 2, subjects: ["Political Theory: Concepts", "Politics in India-I", "GE-II", "AECC"] },
      { number: 3, subjects: ["Introduction to Comparative Government", "Perspectives on International Relations", "GE-III", "SEC"] },
      { number: 4, subjects: ["Political Processes in India", "Global Politics", "GE-IV", "SEC"] },
      { number: 5, subjects: ["Public Policy in India", "DSE-I", "DSE-II"] },
      { number: 6, subjects: ["India's Foreign Policy", "DSE-III", "DSE-IV"] },
    ],
    importantLinks: [
      { label: "DU Admission Portal", url: "https://admission.uod.ac.in" },
    ],
  },
  {
    id: "c5",
    slug: "ba-honours-english",
    name: "B.A. (Hons.) English",
    department: "English",
    duration: "3 Years (6 Semesters)",
    eligibility:
      "Passed 12th with English as one of the subjects from a recognized board with minimum 50% aggregate.",
    overview:
      "B.A. (Hons.) English provides a rich exploration of English literature from classical to contemporary periods. The programme develops critical thinking, analytical writing, and literary appreciation.",
    semesters: [
      { number: 1, subjects: ["Indian Classical Literature", "European Classical Literature", "GE-I", "AECC"] },
      { number: 2, subjects: ["Indian Writing in English", "British Poetry & Drama (14th-17th Century)", "GE-II", "AECC"] },
      { number: 3, subjects: ["American Literature", "British Poetry & Drama (17th-18th Century)", "GE-III", "SEC"] },
      { number: 4, subjects: ["British Literature (18th Century)", "British Romantic Literature", "GE-IV", "SEC"] },
      { number: 5, subjects: ["British Literature (19th Century)", "DSE-I", "DSE-II"] },
      { number: 6, subjects: ["Modern European Drama", "Postcolonial Literature", "DSE-III", "DSE-IV"] },
    ],
    importantLinks: [
      { label: "DU Admission Portal", url: "https://admission.uod.ac.in" },
    ],
  },
];

// ─── Faculty ───────────────────────────────────────────────────
export const MOCK_FACULTY: Faculty[] = [
  {
    id: "f1",
    name: "Dr. Rajesh Kumar Sharma",
    department: "Commerce",
    designation: "Associate Professor & Head",
    email: "rksharma@pgdav.du.ac.in",
    officeHours: "Mon-Fri, 4:00 PM - 5:00 PM",
    photoUrl: "/faculty/placeholder.jpg",
    specialization: "Financial Management & Taxation",
  },
  {
    id: "f2",
    name: "Dr. Priya Mehta",
    department: "English",
    designation: "Associate Professor",
    email: "pmehta@pgdav.du.ac.in",
    officeHours: "Mon-Wed, 3:30 PM - 4:30 PM",
    photoUrl: "/faculty/placeholder.jpg",
    specialization: "Postcolonial Literature",
  },
  {
    id: "f3",
    name: "Prof. Sunil Verma",
    department: "Hindi",
    designation: "Professor & Head",
    email: "sverma@pgdav.du.ac.in",
    officeHours: "Tue-Thu, 4:00 PM - 5:00 PM",
    photoUrl: "/faculty/placeholder.jpg",
    specialization: "Modern Hindi Poetry",
  },
  {
    id: "f4",
    name: "Dr. Anita Gupta",
    department: "Political Science",
    designation: "Associate Professor",
    email: "agupta@pgdav.du.ac.in",
    officeHours: "Mon-Fri, 3:00 PM - 4:00 PM",
    photoUrl: "/faculty/placeholder.jpg",
    specialization: "Indian Government & Politics",
  },
  {
    id: "f5",
    name: "Dr. Vikram Singh",
    department: "Commerce",
    designation: "Assistant Professor",
    email: "vsingh@pgdav.du.ac.in",
    officeHours: "Wed-Fri, 4:30 PM - 5:30 PM",
    photoUrl: "/faculty/placeholder.jpg",
    specialization: "Corporate Accounting & Auditing",
  },
  {
    id: "f6",
    name: "Dr. Neha Agarwal",
    department: "Economics",
    designation: "Assistant Professor",
    email: "nagarwal@pgdav.du.ac.in",
    officeHours: "Mon-Thu, 3:30 PM - 4:30 PM",
    photoUrl: "/faculty/placeholder.jpg",
    specialization: "Microeconomics & Development Economics",
  },
  {
    id: "f7",
    name: "Prof. Manoj Tiwari",
    department: "History",
    designation: "Associate Professor & Head",
    email: "mtiwari@pgdav.du.ac.in",
    officeHours: "Tue-Fri, 4:00 PM - 5:00 PM",
    photoUrl: "/faculty/placeholder.jpg",
    specialization: "Medieval Indian History",
  },
  {
    id: "f8",
    name: "Dr. Kavita Sharma",
    department: "English",
    designation: "Assistant Professor",
    email: "ksharma@pgdav.du.ac.in",
    officeHours: "Mon-Wed, 4:00 PM - 5:00 PM",
    photoUrl: "/faculty/placeholder.jpg",
    specialization: "British Romantic Literature",
  },
];

// ─── Departments ───────────────────────────────────────────────
export const MOCK_DEPARTMENTS: Department[] = [
  { id: "d1", name: "Commerce", slug: "commerce", hod: "Dr. Rajesh Kumar Sharma", coursesCount: 2, description: "The Commerce Department offers comprehensive programmes in accounting, finance, and business studies." },
  { id: "d2", name: "English", slug: "english", hod: "Dr. Priya Mehta", coursesCount: 1, description: "The English Department provides in-depth study of English literature from classical to modern times." },
  { id: "d3", name: "Hindi", slug: "hindi", hod: "Prof. Sunil Verma", coursesCount: 1, description: "The Hindi Department offers programmes in Hindi literature, linguistics, and journalism." },
  { id: "d4", name: "Political Science", slug: "political-science", hod: "Dr. Anita Gupta", coursesCount: 1, description: "The Political Science Department covers political theory, Indian politics, and international relations." },
  { id: "d5", name: "History", slug: "history", hod: "Prof. Manoj Tiwari", coursesCount: 1, description: "The History Department explores Indian and World History from ancient to modern times." },
  { id: "d6", name: "Economics", slug: "economics", hod: "Dr. Neha Agarwal", coursesCount: 1, description: "The Economics Department covers micro and macroeconomics, Indian economy, and development studies." },
];

// ─── Calendar Events ───────────────────────────────────────────
export const MOCK_CALENDAR_EVENTS: CalendarEvent[] = [
  { id: "ce1", title: "Independence Day", date: "2026-08-15", type: "holiday", description: "National holiday" },
  { id: "ce2", title: "Odd Semester Begins", date: "2026-07-15", type: "semester", description: "Start of Odd Semester 2026-27" },
  { id: "ce3", title: "Mid-Semester Exams", date: "2026-09-15", endDate: "2026-09-25", type: "examination" },
  { id: "ce4", title: "Freshers' Orientation", date: "2026-07-20", type: "orientation", description: "Welcome event for new students" },
  { id: "ce5", title: "Gandhi Jayanti", date: "2026-10-02", type: "holiday" },
  { id: "ce6", title: "Dussehra", date: "2026-10-12", type: "holiday" },
  { id: "ce7", title: "Diwali Break", date: "2026-10-29", endDate: "2026-11-03", type: "holiday" },
  { id: "ce8", title: "Annual Cultural Festival – Utkarsh", date: "2026-11-15", endDate: "2026-11-17", type: "event" },
  { id: "ce9", title: "End Semester Exams Begin", date: "2026-12-01", endDate: "2026-12-20", type: "examination" },
  { id: "ce10", title: "Republic Day", date: "2027-01-26", type: "holiday" },
  { id: "ce11", title: "Even Semester Begins", date: "2027-01-15", type: "semester" },
  { id: "ce12", title: "Holi", date: "2027-03-14", type: "holiday" },
];

// ─── Downloads ─────────────────────────────────────────────────
export const MOCK_DOWNLOADS: DownloadItem[] = [
  { id: "dl1", title: "College Prospectus 2026-27", category: "prospectus", fileUrl: "#", fileSize: "4.2 MB", uploadDate: "2026-06-01", fileType: "pdf" },
  { id: "dl2", title: "Fee Structure 2026-27", category: "fee-structure", fileUrl: "#", fileSize: "1.1 MB", uploadDate: "2026-06-01", fileType: "pdf" },
  { id: "dl3", title: "Admission Form", category: "forms", fileUrl: "#", fileSize: "320 KB", uploadDate: "2026-06-15", fileType: "pdf" },
  { id: "dl4", title: "Odd Semester Timetable", category: "timetable", fileUrl: "#", fileSize: "890 KB", uploadDate: "2026-07-10", fileType: "pdf" },
  { id: "dl5", title: "Academic Calendar 2026-27", category: "academic-calendar", fileUrl: "#", fileSize: "1.5 MB", uploadDate: "2026-06-01", fileType: "pdf" },
  { id: "dl6", title: "Examination Form – Regular", category: "examination-forms", fileUrl: "#", fileSize: "450 KB", uploadDate: "2026-06-20", fileType: "pdf" },
  { id: "dl7", title: "Migration Certificate Application", category: "migration-forms", fileUrl: "#", fileSize: "280 KB", uploadDate: "2026-05-15", fileType: "pdf" },
  { id: "dl8", title: "Character Certificate Application", category: "character-certificate", fileUrl: "#", fileSize: "250 KB", uploadDate: "2026-05-15", fileType: "pdf" },
  { id: "dl9", title: "Even Semester Timetable", category: "timetable", fileUrl: "#", fileSize: "920 KB", uploadDate: "2026-01-10", fileType: "pdf" },
  { id: "dl10", title: "Scholarship Application Form", category: "forms", fileUrl: "#", fileSize: "380 KB", uploadDate: "2026-06-05", fileType: "pdf" },
];

// ─── FAQs ──────────────────────────────────────────────────────
export const MOCK_FAQS: FAQ[] = [
  {
    id: "faq1",
    question: "How to apply for admission to PGDAV College (Evening)?",
    answer: "Applications for admission are made through the University of Delhi admission portal at admission.uod.ac.in. Visit the portal, register, fill in your details, select PGDAV College (Evening) as one of your preferences, upload required documents, and submit the application before the deadline.",
    category: "Admissions",
  },
  {
    id: "faq2",
    question: "How to pay college fees online?",
    answer: "College fees can be paid through the University of Delhi SAMARTH portal. Log in with your student ID, navigate to the Fee Payment section, select the semester, choose your payment method (Net Banking/UPI/Card), and complete the payment. Keep the receipt for your records.",
    category: "Fees",
  },
  {
    id: "faq3",
    question: "How to get my examination admit card?",
    answer: "Examination admit cards are issued through the University of Delhi exam portal. Log in with your credentials, go to the Admit Card section, verify your details, and download/print your admit card. Ensure you have paid all fees and have no arrears before attempting to download.",
    category: "Examinations",
  },
  {
    id: "faq4",
    question: "How to check my semester results?",
    answer: "Results are available on the University of Delhi results portal at result.uod.ac.in. Enter your Roll Number and select the relevant examination. You can also visit the college notice board for physical display of results.",
    category: "Results",
  },
  {
    id: "faq5",
    question: "How to obtain a migration certificate?",
    answer: "To obtain a migration certificate: 1) Collect the migration form from the college office or download it from our Downloads section, 2) Fill in the form with your details, 3) Attach required documents (mark sheets, fee receipts), 4) Submit to the college office, 5) Pay the prescribed fee. Processing takes approximately 15-20 working days.",
    category: "Certificates",
  },
  {
    id: "faq6",
    question: "What is the college timing for evening shift?",
    answer: "PGDAV College (Evening) operates from 3:00 PM to 8:30 PM on all working days (Monday to Saturday). The college library is open from 2:00 PM to 8:30 PM. Administrative office hours are from 3:00 PM to 7:00 PM.",
    category: "General",
  },
  {
    id: "faq7",
    question: "How to apply for a scholarship?",
    answer: "Scholarships are available through multiple channels: 1) National Scholarship Portal (NSP) for central government scholarships, 2) State government scholarship portals, 3) University of Delhi scholarships through SAMARTH portal. Visit our Notices section for the latest scholarship announcements with application deadlines.",
    category: "Scholarships",
  },
  {
    id: "faq8",
    question: "How do I contact Team Believe for help?",
    answer: "You can reach Team Believe through: 1) WhatsApp at our helpdesk number, 2) Email at teambelieve.pgdav@gmail.com, 3) Visit the Contact page on our website, 4) Follow us on social media @teambelieve_pgdav. We typically respond within 24 hours during academic sessions.",
    category: "General",
  },
];

// ─── Volunteers ────────────────────────────────────────────────
export const MOCK_VOLUNTEERS: Volunteer[] = [
  { id: "v1", name: "Aman Verma", role: "Founder & Lead", photoUrl: "/volunteers/placeholder.jpg", year: "2014-2017" },
  { id: "v2", name: "Priyanka Singh", role: "Content Head", photoUrl: "/volunteers/placeholder.jpg", year: "2024-2026" },
  { id: "v3", name: "Rohit Chauhan", role: "Technical Lead", photoUrl: "/volunteers/placeholder.jpg", year: "2024-2026" },
  { id: "v4", name: "Sneha Yadav", role: "Social Media Manager", photoUrl: "/volunteers/placeholder.jpg", year: "2024-2026" },
  { id: "v5", name: "Aditya Raj", role: "Help Desk Coordinator", photoUrl: "/volunteers/placeholder.jpg", year: "2025-2027" },
  { id: "v6", name: "Kavya Gupta", role: "Design Lead", photoUrl: "/volunteers/placeholder.jpg", year: "2025-2027" },
];
