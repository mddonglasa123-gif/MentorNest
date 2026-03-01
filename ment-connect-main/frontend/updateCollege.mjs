import { initializeApp } from "firebase/app";
import { getFirestore, collection, getDocs, updateDoc, doc, query, where } from "firebase/firestore";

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

async function updateCollegeName() {
  const q = query(collection(db, "users"), where("role", "==", "mentor"));
  const snapshot = await getDocs(q);

  for (const mentor of snapshot.docs) {
    await updateDoc(doc(db, "users", mentor.id), {
      "education.name": "Maulana Azad College of Engineering & Technology",
    });
    console.log(`✅ Updated: ${mentor.data().name}`);
  }

  console.log("\n🎉 Saare mentors ka college update ho gaya!");
  process.exit(0);
}

updateCollegeName().catch((err) => {
  console.error("❌ Error:", err);
  process.exit(1);
});
