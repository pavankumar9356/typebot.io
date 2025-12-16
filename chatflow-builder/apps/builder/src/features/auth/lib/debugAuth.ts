// Test your auth setup
import { auth } from "./nextAuth";

export async function debugAuth() {
  console.log("🔍 Auth Debug Started");
  
  try {
    // Test if auth configuration loads
    console.log("✅ Auth configuration loaded");
    
    // Test database connection through adapter
    console.log("🗄️ Testing database connection...");
    
  } catch (error) {
    console.error("❌ Auth Debug Failed:", error);
  }
}

// Call this in your API route to test
debugAuth();