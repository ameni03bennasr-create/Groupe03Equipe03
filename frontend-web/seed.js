// seed.js
import { initializeApp } from "firebase/app";
import { getAuth, connectAuthEmulator, createUserWithEmailAndPassword } from "firebase/auth";
import { getFirestore, connectFirestoreEmulator, doc, setDoc } from "firebase/firestore";

const firebaseConfig = { apiKey: "fake-key" };
const app = initializeApp(firebaseConfig);

const auth = getAuth(app);
const db = getFirestore(app);

// Connexion aux émulateurs locaux
connectAuthEmulator(auth, "http://localhost:9099", { disableWarnings: true });
connectFirestoreEmulator(db, "localhost", 8085);

const testAccounts = [
  { email: "admin@campussave.tn", password: "admin123", role: "admin", name: "Super Admin" },
  { email: "student@campussave.tn", password: "student123", role: "student", name: "Yasmine Étudiante" },
  { email: "merchant@campussave.tn", password: "merchant123", role: "merchant", name: "Cafétéria ESSECT" },
  { email: "assoc@campussave.tn", password: "assoc123", role: "association", name: "Club Informatique" }
];

async function seed() {
  console.log("⏳ Création des comptes de test...");
  
  for (const account of testAccounts) {
    try {
      // 1. Créer dans Authentication
      const userCredential = await createUserWithEmailAndPassword(auth, account.email, account.password);
      const uid = userCredential.user.uid;

      // 2. Créer dans Firestore avec le rôle
      await setDoc(doc(db, "users", uid), {
        name: account.name,
        email: account.email,
        role: account.role,
        status: "approved"
      });

      console.log(`✅ Compte créé : ${account.email} (${account.role})`);
    } catch (error) {
      if (error.code === 'auth/email-already-in-use') {
        console.log(`⚠️ Le compte ${account.email} existe déjà.`);
      } else {
        console.error(`❌ Erreur pour ${account.email}:`, error.message);
      }
    }
  }
  console.log("🎉 Terminé ! Vous pouvez vous connecter avec ces comptes.");
  process.exit(0);
}

seed();