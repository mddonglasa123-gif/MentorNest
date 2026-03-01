import { initializeApp } from "firebase/app";
import { getFirestore, doc, setDoc } from "firebase/firestore";
import { v4 as uuid } from "uuid";

const firebaseConfig = {
  apiKey: "AIzaSyA0jtUuOTkQalHxHJwqmapXK6iSpKdhCo4",
  authDomain: "mentornest-63f8b.firebaseapp.com",
  projectId: "mentornest-63f8b",
  storageBucket: "mentornest-63f8b.firebasestorage.app",
  messagingSenderId: "671576662212",
  appId: "1:671576662212:web:75cfb8eb525b8c7a562991",
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

const mentors = [
  {
    name: "Md Arbaz Amiri",
    email: "mdarbazamiri@gmail.com",
    role: "mentor",
    domain: "MERN Stack Developer",
    location: "India",
    gender: "Male",
    verified: true,
    profile: "https://randomuser.me/api/portraits/men/32.jpg",
    skills: { 0: "MongoDB", 1: "Express", 2: "React", 3: "Node.js" },
    education: {
      name: "XYZ University",
      degree: "B.Tech",
      field: "Computer Science",
      startYear: "2018",
      endYear: "2022",
      location: "India",
    },
  },
  {
    name: "Syed Adil",
    email: "syedadil@gmail.com",
    role: "mentor",
    domain: "React Developer",
    location: "India",
    gender: "Male",
    verified: true,
    profile: "https://randomuser.me/api/portraits/men/45.jpg",
    skills: { 0: "React", 1: "JavaScript", 2: "TailwindCSS" },
    education: {
      name: "ABC College",
      degree: "B.Sc",
      field: "IT",
      startYear: "2019",
      endYear: "2023",
      location: "India",
    },
  },
  {
    name: "Aliza",
    email: "aliza@gmail.com",
    role: "mentor",
    domain: "Product Manager",
    location: "India",
    gender: "Female",
    verified: true,
    profile: "https://randomuser.me/api/portraits/women/44.jpg",
    skills: { 0: "Product Management", 1: "Agile", 2: "Figma" },
    education: {
      name: "DEF Institute",
      degree: "MBA",
      field: "Management",
      startYear: "2017",
      endYear: "2021",
      location: "India",
    },
  },
  {
    name: "Md Shad",
    email: "mdshad@gmail.com",
    role: "mentor",
    domain: "Android Developer",
    location: "India",
    gender: "Male",
    verified: true,
    profile: "https://randomuser.me/api/portraits/men/52.jpg",
    skills: { 0: "Android", 1: "Kotlin", 2: "Java", 3: "Firebase" },
    education: {
      name: "GHI University",
      degree: "B.Tech",
      field: "Electronics",
      startYear: "2018",
      endYear: "2022",
      location: "India",
    },
  },
  {
    name: "Md Zeeshan",
    email: "mdzeeshan@gmail.com",
    role: "mentor",
    domain: "Blockchain Developer",
    location: "India",
    gender: "Male",
    verified: true,
    profile: "https://randomuser.me/api/portraits/men/61.jpg",
    skills: { 0: "Blockchain", 1: "Solidity", 2: "Web3.js", 3: "Ethereum" },
    education: {
      name: "JKL College",
      degree: "B.Tech",
      field: "Computer Science",
      startYear: "2017",
      endYear: "2021",
      location: "India",
    },
  },
];

async function addMentors() {
  for (const mentor of mentors) {
    const id = uuid();
    await setDoc(doc(db, "users", id), {
      ...mentor,
      userid: id,
    });
    console.log(`✅ Added: ${mentor.name}`);
  }
  console.log("\n🎉 Saare mentors add ho gaye!");
  process.exit(0);
}

addMentors().catch((err) => {
  console.error("❌ Error:", err);
  process.exit(1);
});
