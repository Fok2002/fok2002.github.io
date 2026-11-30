/* Change this file to get your personal Portfolio */

// To change portfolio colors globally go to the  _globalColor.scss file

import emoji from "react-easy-emoji";
import splashAnimation from "./assets/lottie/splashAnimation"; // Rename to your file name for custom animation

// Splash Screen

const splashScreen = {
  enabled: true, // set false to disable splash screen
  animation: splashAnimation,
  duration: 2000 // Set animation duration as per your animation
};

// Summary And Greeting Section

const illustration = {
  animated: true // Set to false to use static SVG
};

const greeting = {
  username: "Foksia Allafi",
  title: "Hi all, I'm Foksia",
  subTitle: emoji(
    "Full Stack Developer and IT professional based in Kigali, Rwanda 🚀 I build web applications with JavaScript, React, Node.js, PHP and Python, and I also help clients with IT support and graphic design."
  ),
  resumeLink:
    "https://drive.google.com/file/d/1g9L4Xso7lik2V_2DmtGFBYCXI1MkbwtM/view?usp=drive_link", // Set to empty to hide the button
  displayGreeting: true // Set false to hide this section, defaults to true
};

// Social Media Links

const socialMediaLinks = {
  github: "https://github.com/Fok2002",
  linkedin: "", // add your LinkedIn URL here
  gmail: "foksiaallafi1@gmail.com",
  gitlab: "",
  facebook: "",
  medium: "",
  stackoverflow: "",
  // Instagram, Twitter and Kaggle are also supported in the links!
  // To customize icons and social links, tweak src/components/SocialMedia
  display: true // Set true to display this section, defaults to false
};

// Skills Section

const skillsSection = {
  title: "What I do",
  subTitle: "FULL STACK DEVELOPER, IT SUPPORT AND GRAPHIC DESIGN",
  skills: [
    emoji(
      "⚡ Build full stack web applications with the MERN, MEVN and PERN stacks"
    ),
    emoji(
      "⚡ Develop real-time features with WebSockets and build GraphQL APIs"
    ),
    emoji(
      "⚡ Backend development with PHP and Python, including payment plugin integration"
    ),
    emoji(
      "⚡ Remote IT support, networking and server setup, plus logos, flyers and posters"
    )
  ],

  /* Make Sure to include correct Font Awesome Classname to view your icon
https://fontawesome.com/icons?d=gallery */

  softwareSkills: [
    {skillName: "html-5", fontAwesomeClassname: "fab fa-html5"},
    {skillName: "css3", fontAwesomeClassname: "fab fa-css3-alt"},
    {skillName: "JavaScript", fontAwesomeClassname: "fab fa-js"},
    {skillName: "reactjs", fontAwesomeClassname: "fab fa-react"},
    {skillName: "nodejs", fontAwesomeClassname: "fab fa-node"},
    {skillName: "PHP", fontAwesomeClassname: "fab fa-php"},
    {skillName: "python", fontAwesomeClassname: "fab fa-python"},
    {skillName: "java", fontAwesomeClassname: "fab fa-java"},
    {skillName: "sql-database", fontAwesomeClassname: "fas fa-database"},
    {skillName: "networking", fontAwesomeClassname: "fas fa-network-wired"}
  ],
  display: true // Set false to hide this section, defaults to true
};

// Education Section

const educationInfo = {
  display: true, // Set false to hide this section, defaults to true
  schools: [
    {
      schoolName: "University of Kigali",
      logo: require("./assets/images/uokLogo.png"),
      subHeader: "Bachelor's Degree in Information Technology",
      duration: "2023 - Present",
      desc: "Focus: software development, databases, networking and information systems."
    },
    {
      schoolName: "Lycée-Collège Adventist",
      subHeader: "Baccalaureate / High School Certificate",
      duration: "2020 - 2021"
    },
    {
      schoolName: "Collège Temple de l'Excellence",
      subHeader: "Brevet d'Études Fondamentales (BEF)",
      duration: "2017 - 2018"
    }
  ]
};

// Your top 3 proficient stacks/tech experience

const techStack = {
  viewSkillBars: true, //Set it to true to show Proficiency Section
  experience: [
    {
      Stack: "Frontend/Design", //Insert stack or technology you have experience in
      progressPercentage: "90%" //Insert relative proficiency in percentage
    },
    {
      Stack: "Backend",
      progressPercentage: "80%"
    },
    {
      Stack: "Programming",
      progressPercentage: "60%"
    }
  ],
  displayCodersrank: false // Set true to display codersrank badges section need to changes your username in src/containers/skillProgress/skillProgress.js:17:62, defaults to false
};

// Work experience section

const workExperiences = {
  display: true, //Set it to true to show workExperiences Section
  experience: [
    {
      role: "Backend Developer",
      company: "Fosia HUB",
      companylogo: require("./assets/images/fosiaHubLogo.png"),
      date: "June 2026 – Present"
    },
    {
      role: "Sales Management and Marketing",
      company: "Gamabe Gas Trading",
      companylogo: require("./assets/images/gamabeLogo.png"),
      date: "August 2026 – November 2026"
    },
    {
      role: "Full Stack Development Intern",
      company: "Codveda Technologies",
      companylogo: require("./assets/images/codvedaLogo.png"),
      date: "June 2026 – August 2026",
      descBullets: [
        "Built full stack applications with the MERN, MEVN and PERN stacks",
        "Built WebSockets for real-time communication",
        "Developed GraphQL APIs"
      ]
    },
    {
      role: "Freelance IT & Graphic Design Assistant",
      company: "Self-employed",
      companylogo: require("./assets/images/freelanceLogo.png"),
      date: "2024 – Present",
      descBullets: [
        "Remote IT assistance and technical problem-solving for clients",
        "Designed logos, flyers, posters and other promotional materials",
        "Managed projects independently and delivered on agreed deadlines"
      ]
    }
  ]
};

/* Your Open Source Section to View Your Github Pinned Projects
To know how to get github key look at readme.md */

const openSource = {
  showGithubProfile: "true", // Set true or false to show Contact profile using Github, defaults to true
  display: true // Set false to hide this section, defaults to true
};

// Some big projects you have worked on

const bigProjects = {
  title: "Projects",
  subtitle: "SOME OF THE THINGS I HAVE BUILT",
  projects: [
    {
      projectName: "Fosia Crowdfunding",
      projectDesc: "A crowdfunding plugin for WordPress.",
      footerLink: [
        {
          name: "Visit Website",
          url: "https://wordpress.org/plugins/fosia-crowdfunding-lite/"
        }
      ]
    },
    {
      projectName: "Gamabe Gas Trading Website",
      projectDesc:
        "Online store for buying gas and related products in one click, with a delivery tracking system."
    },
    {
      projectName: "Payment Plugin",
      projectDesc: "A payment plugin built with PHP."
    },
    {
      projectName: "Transaction Ledger System",
      projectDesc: "A ledger application built with PostgreSQL, Express.js, React.js and Node.js."
    },
    {
      projectName: "Pharmacy Management System",
      projectDesc: "A pharmacy management system built with Django (in progress)."
    },
    {
      projectName: "Offensive Message Detection",
      projectDesc:
        "Detection of offensive messages on social media to protect online safety, with a Java backend and Python machine learning."
    },
    {
      projectName: "Student Management Portal",
      projectDesc: "A student management portal built with React.js."
    },
    {
      projectName: "30 Days JS Challenge",
      projectDesc: "30 small projects, one per day, built with HTML, CSS and JavaScript."
    }
  ],
  display: true // Set false to hide this section, defaults to true
};

// Achievement Section
// Include certificates, talks etc

const achievementSection = {
  title: emoji("Certifications 🏆 "),
  subtitle: "Courses and certifications I have completed.",

  achievementsCards: [
    {
      title: "Programming & Data (SoloLearn)",
      subtitle:
        "Introduction to SQL, SQL Intermediate, Introduction to Python, Python Intermediate, Web Development, JavaScript Intermediate and Visualize your Data.",
      image: require("./assets/images/sololearnBadge.png"),
      imageAlt: "SoloLearn",
      footerLink: []
    },
    {
      title: "AI & Machine Learning (SoloLearn)",
      subtitle:
        "ML for Beginners, AI-Powered A/B Testing, Think Creatively with AI, Ethical AI Foundations and Tech for Everyone.",
      image: require("./assets/images/sololearnBadge.png"),
      imageAlt: "SoloLearn",
      footerLink: []
    },
    {
      title: "Artificial Intelligence Fundamentals",
      subtitle: "Completed on Udacity.",
      image: require("./assets/images/udacityBadge.png"),
      imageAlt: "Udacity",
      footerLink: []
    },
    {
      title: "Hack the Login",
      subtitle: "Cybersecurity training completed on HackerDNA.",
      image: require("./assets/images/hackerdnaBadge.png"),
      imageAlt: "HackerDNA",
      footerLink: []
    }
  ],
  display: true // Set false to hide this section, defaults to true
};

// Blogs Section

const blogSection = {
  title: "Blogs",
  subtitle:
    "With Love for Developing cool stuff, I love to write and teach others what I have learnt.",
  displayMediumBlogs: "false", // Set true to display fetched medium blogs instead of hardcoded ones
  blogs: [
    {
      url: "https://blog.usejournal.com/create-a-google-assistant-action-and-win-a-google-t-shirt-and-cloud-credits-4a8d86d76eae",
      title: "Win a Google Assistant Tshirt and $200 in Google Cloud Credits",
      description:
        "Do you want to win $200 and Google Assistant Tshirt by creating a Google Assistant Action in less then 30 min?"
    },
    {
      url: "https://medium.com/@saadpasta/why-react-is-the-best-5a97563f423e",
      title: "Why REACT is The Best?",
      description:
        "React is a JavaScript library for building User Interface. It is maintained by Facebook and a community of individual developers and companies."
    }
  ],
  display: false // Set false to hide this section, defaults to true
};

// Talks Sections

const talkSection = {
  title: "TALKS",
  subtitle: emoji(
    "I LOVE TO SHARE MY LIMITED KNOWLEDGE AND GET A SPEAKER BADGE 😅"
  ),

  talks: [
    {
      title: "Build Actions For Google Assistant",
      subtitle: "Codelab at GDG DevFest Karachi 2019",
      slides_url: "https://bit.ly/saadpasta-slides",
      event_url: "https://www.facebook.com/events/2339906106275053/"
    }
  ],
  display: false // Set false to hide this section, defaults to true
};

// Podcast Section

const podcastSection = {
  title: emoji("Podcast 🎙️"),
  subtitle: "I LOVE TO TALK ABOUT MYSELF AND TECHNOLOGY",

  // Please Provide with Your Podcast embeded Link
  podcast: [
    "https://anchor.fm/codevcast/embed/episodes/DevStory---Saad-Pasta-from-Karachi--Pakistan-e9givv/a-a15itvo"
  ],
  display: false // Set false to hide this section, defaults to true
};

// Resume Section
const resumeSection = {
  title: "Resume",
  subtitle: "Feel free to download my resume",

  // Please Provide with Your Podcast embeded Link
  display: true // Set false to hide this section, defaults to true
};

const contactInfo = {
  title: emoji("Contact Me ☎️"),
  subtitle:
    "Discuss a project or just want to say hi? My Inbox is open for all.",
  number: "+250791376557",
  email_address: "foksiaallafi1@gmail.com"
};

// Twitter Section

const twitterDetails = {
  userName: "twitter", //Replace "twitter" with your twitter username without @
  display: false // Set true to display this section, defaults to false
};

const isHireable = true; // Set false if you are not looking for a job. Also isHireable will be display as Open for opportunities: Yes/No in the GitHub footer

export {
  illustration,
  greeting,
  socialMediaLinks,
  splashScreen,
  skillsSection,
  educationInfo,
  techStack,
  workExperiences,
  openSource,
  bigProjects,
  achievementSection,
  blogSection,
  talkSection,
  podcastSection,
  contactInfo,
  twitterDetails,
  isHireable,
  resumeSection
};
