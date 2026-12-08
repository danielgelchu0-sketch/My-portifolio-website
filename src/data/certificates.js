import freecodecampPng from "../assets/certificates/freecodecamp-responsive-web-design.png";
import freecodecampWebp from "../assets/certificates/freecodecamp-responsive-web-design.webp";
import udacityPng from "../assets/certificates/udacity-programming-fundamentals.png";
import udacityWebp from "../assets/certificates/udacity-programming-fundamentals.webp";

/**
 * Static verified certifications extracted from credential records.
 */
export const certificates = [
  {
    id: "freecodecamp-responsive-web-design",
    title: "Responsive Web Design Developer Certification",
    issuer: "freeCodeCamp.org",
    issuerSubtitle: "Signed by Quincy Larson, Executive Director",
    recipient: "Daniel Gelchu",
    issueDate: "December 8, 2026",
    effort: "~300 Hours of Coursework & Projects",
    credentialId: "daniel_gelchu/responsive-web-design-v9",
    verifyUrl:
      "https://www.freecodecamp.org/certification/daniel_gelchu/responsive-web-design-v9",
    pdfUrl: "/certificates/freecodecamp-responsive-web-design.pdf",
    image: freecodecampPng,
    imageWebp: freecodecampWebp,
    summary:
      "Completed an intensive ~300-hour frontend curriculum focused on semantic HTML5, modern CSS layout systems (Flexbox & Grid), responsive media queries, typography, and accessible UI craftsmanship.",
    skills: [
      "Semantic HTML5",
      "CSS3 Flexbox & Grid",
      "Responsive Layouts",
      "Web Accessibility",
      "UI Architecture",
    ],
    accent: "navy",
  },
  {
    id: "udacity-programming-fundamentals",
    title: "Global Chapters — Ethiopia: Programming Fundamentals",
    issuer: "Udacity (Part of Accenture)",
    issuerSubtitle: "5 Million Ethiopian Coders Initiative • MInT & MoLS",
    recipient: "Daneil Dg",
    issueDate: "March 5, 2026",
    effort: "Verified Certificate of Completion",
    credentialId: "d63a507c-e7b4-4b38-896e-3280a3ecc1de",
    verifyUrl:
      "https://confirm.udacity.com/lp/d63a507c-e7b4-4b38-896e-3280a3ecc1de",
    pdfUrl: "/certificates/udacity-certificate.pdf",
    image: udacityPng,
    imageWebp: udacityWebp,
    summary:
      "Earned through Udacity's Global Chapters Ethiopia Program in partnership with the 5 Million Ethiopian Coders Initiative, strengthening foundational programming logic, structured problem-solving, and core web development workflows.",
    skills: [
      "Programming Fundamentals",
      "Problem Decomposition",
      "Web Foundations",
      "Structured Logic",
      "Debugging",
    ],
    accent: "burgundy",
  },
];
