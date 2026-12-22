import vanlifeImage from "../assets/images/vanlife-project.png";
import vanlifeImage2 from "../assets/images/vanlife-listings-full.png";
import freshcartImage from "../assets/images/freshcart-project.png";
import freshcartImage2 from "../assets/images/freshcart-project1.png";
import solodeskImage from "../assets/images/solodesk.png";
import solodeskImage2 from "../assets/images/solodesk1.png";
import blueskyeRentalImage from "../assets/images/bluesky-rentals2.png";
import blueskyeRentalImage2 from "../assets/images/bluesky-rentals1.png";
import freshcartMobileImage from "../assets/images/freshcartmobile.png";
import freshcartlaptopImage from "../assets/images/freshcartlaptop.png";
import valifeMobileImage from "../assets/images/vanlifemobile.png";
import vanlifelaptopImage from "../assets/images/vanlifelaptop.png";
import solodeskMobileImage from "../assets/images/solodesk-mobile.png";
import solodesklaptopImage from "../assets/images/solodesk1.png";
import blueskyeRentalMobileImage from "../assets/images/blueskyrentalsmobile.png";
import blueskyeRentallaptopImage from "../assets/images/blueskylaptop.png";
export const projects = [
  {
    id: "vanlife",
    name: "Vanlife",
    description: "Find a camper van by type, compare daily rates, and explore rental details.",
    overview: "Vanlife helps travelers narrow a catalog of camper vans to Simple, Luxury, or Rugged options. Each van has a detail page with photos, a daily rate, and rental information. A separate host area shows listed vans, income, and reviews. The app uses Cloud Firestore for van data and React Router for navigation. I stored the active van filter in the URL so a filtered listing can be refreshed or shared with the same selection.",
    image: vanlifeImage,
    secondImage: vanlifeImage2,
    mobileImage: valifeMobileImage,
    laptopImage: vanlifelaptopImage,
    skills: ["React", "JavaScript", "HTML", "CSS", "React Router", "Firebase (Cloud Firestore)"],
    liveUrl: "https://vanlife-s3ql.netlify.app/",
    codeUrl: "https://github.com/samuelSarfo123/vanlife",
  },
  {
    id: "freshcart",
    name: "FreshCart",
    description: "Browse groceries by category, build a cart, and review your order at checkout.",
    overview: "FreshCart takes shoppers from a category-based storefront to individual product pages. Shoppers can add items to a shared cart, update quantities, and review their order before checkout. The app uses Supabase Auth for accounts and React Leaflet for the delivery map. I used React Context to share cart state across the shopping flow and saved it in browser storage so a refresh keeps the items in the cart.",
    image: freshcartImage,
    secondImage: freshcartImage2,
    mobileImage: freshcartMobileImage, 
    laptopImage: freshcartlaptopImage,
    skills: ["React", "JavaScript", "HTML", "CSS", "React Router", "Supabase Auth", "React Leaflet"],
    liveUrl: "https://freshcart-eice.netlify.app/",
    codeUrl: "https://github.com/samuelSarfo123/FreshCart",
  },
  {
    id: "solodesk",
    name: "SoloDesk",
    description: "A freelancer workspace for managing clients, projects, and invoices in one place.",
    overview: "SoloDesk brings client records, project work, and billing into one dashboard. Freelancers can create invoices, record payments, and see what is still outstanding alongside recent projects. Supabase supports sign-in and stores workspace data. I built the invoice details screen to show recorded payments alongside the remaining balance, giving freelancers a single place to see what is still owed.",
    image: solodeskImage,
    secondImage: solodeskImage2,
    mobileImage: solodeskMobileImage,
    laptopImage: solodesklaptopImage,
    skills: ["React", "JavaScript", "HTML", "CSS", "React Router", "Supabase"],
    liveUrl: "https://solodesk-viyg.netlify.app/",
    codeUrl: "https://github.com/samuelSarfo123/solodesk",
  },
  {
    id: "blueskye-rentals",
    name: "BlueSkye Rentals",
    description: "Explore rental properties, save favorites, and manage bookings as a guest or host.",
    overview: "BlueSkye Rentals lets guests browse properties, inspect listing details, and select dates in a booking widget. Signed-in guests can revisit saved properties and bookings from their dashboard. Hosts have a separate dashboard for managing listings and bookings, with Supabase supporting accounts and app data. I built the date selection flow into the property page so guests can choose check-in and check-out while reviewing a listing.",
    image: blueskyeRentalImage2,
    secondImage:blueskyeRentalImage,
    mobileImage: blueskyeRentalMobileImage,
    laptopImage: blueskyeRentallaptopImage,
    skills: ["React", "JavaScript", "HTML", "CSS", "React Router", "Supabase"],
    liveUrl: "https://buleskyrentals.netlify.app/",
    codeUrl: "https://github.com/samuelSarfo123/buleskyrentals",
  },
];
