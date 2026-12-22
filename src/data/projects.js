import rentloopImg from '../assets/projects/rentloop.svg';
import qwiksyImg from '../assets/projects/qwiksy.svg';
import shreeRamImg from '../assets/projects/shree-ram-flour-mill.svg';
import baklendImg from '../assets/projects/baklend-bakery.svg';
import freshcartImg from '../assets/projects/freshcart-grocery.svg';
import careersyncImg from '../assets/projects/careersync.svg';
import smartAttendanceImg from '../assets/projects/smart-attendance.svg';

export const featuredProjects = [
  {
    id: 'rentloop',
    title: 'RentLoop – Smart Rental Marketplace',
    category: 'Academic',
    status: 'Completed',
    image: rentloopImg,
    imageAlt: 'RentLoop Smart Rental Marketplace web application preview',
    shortDescription:
      'A professional rental marketplace to rent electronics, furniture, vehicles, appliances and more by the day, with verified owners and refundable deposits.',
    fullDescription:
      'RentLoop is a complete smart rental marketplace built as a college project. Users can search and filter items by category and city, book by date with a clear bill, save favourites, list their own items to earn money, and use the unique Smart Match feature to get the best rental recommendation within budget. It includes sign up, login, forgot password, an admin dashboard, order history and dark/light mode.',
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'LocalStorage', 'GitHub Pages'],
    architecture: 'Responsive single-page marketplace with client-side authentication, role-based admin dashboard, Smart Match recommendation logic and browser-persisted bookings.',
    features: [
      'Smart Match recommendation by purpose, budget and days',
      'Sign up, login and forgot password flow',
      'Admin login and dashboard for items, users and bookings',
      'Dark mode and light mode with saved preference',
      'Search, category and city filters with price sorting',
      'Date booking with rent, delivery and deposit bill',
      'Wishlist, My Bookings cart and order history',
      'List Your Item with earnings calculator'
    ],
    githubUrl: 'https://github.com/Thakkar1810/rentloop',
    githubLabel: 'View GitHub Repo',
    demoPath: '/demo/rentloop',
    shortTabLabel: 'RentLoop',
    liveUrl: 'https://thakkar1810.github.io/rentloop/',
    liveLabel: 'View Website',
    highlight: 'Smart Rental Marketplace'
  },
  {
    id: 'qwiksy',
    title: 'QWIKSY – Premix Flour Management',
    category: 'Full Stack',
    status: 'Completed',
    image: qwiksyImg,
    imageAlt: 'Qwiksy Premix Flour Management web application preview',
    shortDescription:
      'A web-based premix flour management and product showcase project developed for Shree Ram Flour Mill’s Qwiksy brand.',
    fullDescription:
      'A full-stack e-commerce and premix catalog platform built for Shree Ram Flour Mill’s Qwiksy brand. Features a responsive customer storefront with product discovery, cart and wishlist management, user authentication, invoice generation, and an administrative operations dashboard.',
    technologies: ['HTML', 'CSS', 'JavaScript', 'PHP', 'MySQL'],
    architecture: 'Session-based PHP authentication, normalized MySQL tables (`qwiksy_db`), and modular storefront + admin views.',
    features: [
      'Product management',
      'Product categories',
      'Admin dashboard',
      'Product descriptions and pricing',
      'User authentication',
      'Shopping cart',
      'Wishlist functionality',
      'Responsive interface'
    ],
    githubUrl: 'https://github.com/Thakkar1810/qwiksy',
    githubLabel: 'View GitHub Repo',
    demoPath: '/demo/qwiksy',
    shortTabLabel: 'Qwiksy',
    liveUrl: 'https://thakkar1810.github.io/qwiksy/',
    liveLabel: 'View Website',
    highlight: 'E-Commerce & Admin Platform'
  },
  {
    id: 'shree-ram-flour-mill',
    title: 'Shree Ram Flour Mill Website',
    category: 'Full Stack',
    status: 'Completed',
    image: shreeRamImg,
    imageAlt: 'Shree Ram Flour Mill full-stack website preview',
    shortDescription:
      'A website developed for a family flour mill business established in 1991, showcasing products, services, and business information.',
    fullDescription:
      'An end-to-end business showcase and order management portal crafted for Shree Ram Flour Mill (Est. 1991). Combines product catalog browsing, customer address & order tracking, role-based authentication, an admin pending-order workflow, and a custom pure-PHP PDF invoice generator.',
    technologies: ['HTML', 'CSS', 'JavaScript', 'PHP', 'MySQL'],
    architecture: 'Multi-role PHP backend (`flour_mill.sql`), pending-order processing, and pure PHP PDF invoice generation without external libraries.',
    features: [
      'Product & service showcase (Est. 1991 heritage)',
      'Customer signup, login & password recovery',
      'Address management & order tracking',
      'Pure PHP PDF invoice generation',
      'Admin dashboard for orders, products & users',
      'Normalized MySQL database schema'
    ],
    githubUrl: 'https://github.com/Thakkar1810/shree-ram-flour-mill',
    githubLabel: 'View GitHub Repo',
    demoPath: '/demo/shree-ram-flour-mill',
    shortTabLabel: 'Flour Mill',
    liveUrl: 'https://thakkar1810.github.io/shree-ram-flour-mill/',
    liveLabel: 'View Website',
    highlight: 'Business & Order Portal'
  },
  {
    id: 'baklend-bakery',
    title: 'Baklend Bakery – Online Bakery Store',
    category: 'Full Stack',
    status: 'Completed',
    image: baklendImg,
    imageAlt: 'Baklend Bakery full-stack storefront preview',
    shortDescription:
      'A warm, full-stack PHP & MySQL bakery storefront featuring Breads, Cakes, Cookies, and Pastries with customer checkout and an admin management suite.',
    fullDescription:
      'Designed and built an online bakery store on a custom relational database (`baklend_db`). Customers can sign up, browse curated bakery categories, manage shopping carts, save delivery addresses, complete checkout, and view invoices, while admins manage products, orders, and registered users.',
    technologies: ['HTML', 'CSS', 'JavaScript', 'PHP', 'MySQL'],
    architecture: 'Relational schema (`baklend_db.sql`) with separate customer storefront and authenticated admin CRUD panels.',
    features: [
      'Category catalog (Breads, Cakes, Cookies, Pastries)',
      'Customer signup, login & session cart',
      'Delivery address & checkout payment flow',
      'Order invoice generation (`invoice.php`)',
      'Admin add, edit & delete product controls',
      'Admin order tracking & user directory'
    ],
    githubUrl: 'https://github.com/Thakkar1810/baklend-bakery',
    githubLabel: 'View GitHub Repo',
    demoPath: '/demo/baklend-bakery',
    shortTabLabel: 'Baklend',
    liveUrl: 'https://thakkar1810.github.io/baklend-bakery/',
    liveLabel: 'View Website',
    highlight: 'Bakery E-Commerce Suite'
  },
  {
    id: 'freshcart-grocery',
    title: 'FreshCart – Online Grocery Store',
    category: 'Full Stack',
    status: 'Completed',
    image: freshcartImg,
    imageAlt: 'FreshCart Online Grocery Store web application preview',
    shortDescription:
      'An end-to-end online grocery shopping web application supporting Fruits, Vegetables, Dairy, Snacks, and Bakery categories with real-time cart tracking.',
    fullDescription:
      'A full-stack grocery e-commerce platform built with PHP and MySQL. Provides authenticated customer shopping across multiple daily-essentials categories, dynamic cart item counters, address and payment workflows, printable order invoices, and an admin control panel for inventory and order fulfillment.',
    technologies: ['HTML', 'CSS', 'JavaScript', 'PHP', 'MySQL'],
    architecture: 'Session-driven cart & checkout pipeline backed by MySQL CRUD operations and an isolated admin dashboard.',
    features: [
      'Multi-category catalog (Fruits, Vegetables, Dairy, Snacks, Bakery)',
      'Live shopping cart badge & quantity updates',
      'Address book & checkout payment pages',
      'Automated order invoice view',
      'Admin product & inventory management',
      'Customer & order administration panel'
    ],
    githubUrl: 'https://github.com/Thakkar1810/freshcart-grocery',
    githubLabel: 'View GitHub Repo',
    demoPath: '/demo/freshcart-grocery',
    shortTabLabel: 'FreshCart',
    liveUrl: 'https://thakkar1810.github.io/freshcart-grocery/',
    liveLabel: 'View Website',
    highlight: 'Grocery E-Commerce Platform'
  },
  {
    id: 'careersync',
    title: 'CareerSync – Career Development Platform',
    category: 'Hackathon',
    status: 'Completed',
    image: careersyncImg,
    imageAlt: 'CareerSync hackathon project preview',
    shortDescription:
      'A hackathon project focused on career development and helping users connect their skills with career opportunities.',
    fullDescription:
      'Built collaboratively with Team Atmiya Devs during the National Level Hackathon CODEManthan 3.0 & TECHSPRINT 2.0 (23–24 September 2026). CareerSync helps learners map their technical skills to structured career opportunities.',
    tagline: 'Sync Your Skills. Shape Your Career.',
    team: 'Atmiya Devs',
    achievement:
      'Certificate of Appreciation at National Level Hackathon CODEManthan 3.0 & TECHSPRINT 2.0, held on 23–24 September 2026.',
    technologies: ['HTML', 'CSS', 'JavaScript', 'Web Platform'],
    architecture: 'Rapid hackathon prototype built with Team Atmiya Devs connecting user skill profiles to matched career pathways.',
    features: [
      'Skill-to-career mapping workflow',
      'Team Atmiya Devs collaborative build',
      'National Hackathon Certificate of Appreciation',
      'Responsive modern user interface'
    ],
    githubUrl: 'https://github.com/MeetAj369/CareerSync',
    githubLabel: 'View GitHub Repo',
    demoPath: '/demo/careersync',
    shortTabLabel: 'CareerSync',
    liveUrl: null,
    liveLabel: 'View Website',
    highlight: 'National Hackathon Recognition'
  },
  {
    id: 'smart-attendance-system',
    title: 'Smart Attendance System',
    category: 'Academic',
    status: 'Academic Project',
    image: smartAttendanceImg,
    imageAlt: 'Smart Attendance System biometric face recognition app preview',
    shortDescription:
      'An academic face-recognition attendance web app featuring live webcam or AI scan simulation, student enrollment, analytics, and CSV attendance export.',
    fullDescription:
      'An interactive academic face-recognition attendance management portal. Supports live browser webcam verification or simulated AI face-landmark scanning, real-time Present/Late/Absent roll-call tracking across BCA subjects, new student enrollment, and one-click CSV attendance report exports.',
    technologies: ['ReactJS', 'WebRTC Camera API', 'Face Recognition UI', 'Attendance Analytics'],
    architecture: 'Interactive client biometric scanner UI with live/simulated webcam feed, student roster state, and CSV export generator.',
    features: [
      'Live Webcam & AI Face Scan Simulation',
      'Student biometric enrollment & verification',
      'Present / Late / Absent real-time analytics',
      '1-Click CSV attendance sheet download'
    ],
    githubUrl: null,
    githubLabel: 'Interactive Web Build',
    demoPath: '/demo/smart-attendance-system',
    shortTabLabel: 'Attendance',
    liveUrl: null,
    liveLabel: 'View Website',
    highlight: 'Interactive Academic Web App'
  }
];

export const upcomingProjects = [
  {
    id: 'upcoming-ai',
    title: 'AI-Based Applications',
    status: 'Upcoming Project',
    category: 'Artificial Intelligence',
    description:
      'Exploring practical AI-powered web tools, intelligent assistants, and prompt-driven automation workflows built for real user problems.',
    plannedStack: ['Python', 'AI APIs', 'ReactJS', 'Node.js']
  },
  {
    id: 'upcoming-react',
    title: 'Advanced ReactJS Applications',
    status: 'Upcoming Project',
    category: 'Frontend Architecture',
    description:
      'Building scalable single-page applications with reusable component systems, clean state management, routing, and modern UI animations.',
    plannedStack: ['ReactJS', 'JavaScript ES6+', 'React Router', 'CSS Architecture']
  },
  {
    id: 'upcoming-fullstack',
    title: 'Full Stack Web Applications',
    status: 'Upcoming Project',
    category: 'Full Stack Engineering',
    description:
      'Designing end-to-end applications featuring RESTful APIs, authentication, relational databases, and cloud-ready deployment.',
    plannedStack: ['ReactJS', 'Node.js', 'MySQL', 'REST APIs']
  }
];
