import { PublicClientApplication } from "@azure/msal-browser"

const msalConfig = {
  auth: {
    clientId: process.env.NEXT_PUBLIC_AZURE_CLIENT_ID || "50dc98e4-a87b-4ca0-bc45-70bee9a22aa8",
    authority: `https://login.microsoftonline.com/${process.env.NEXT_PUBLIC_AZURE_TENANT_ID || "340f3958-a349-4226-981e-a9fa9bf43d67"}`,
    redirectUri: typeof window !== "undefined" ? window.location.origin : "http://localhost:3000",
  },
  cache: {
    cacheLocation: "localStorage",
    storeAuthStateInCookie: false,
  },
}

export const msalInstance = new PublicClientApplication(msalConfig)

// Wrap in init logic
let initialized = false

export async function getMsalInstance() {
  if (!initialized) {
    await msalInstance.initialize()
    initialized = true
  }
  return msalInstance
}

export const loginRequest = {
  scopes: ["https://graph.microsoft.com/User.Read", "https://graph.microsoft.com/Calendars.ReadWrite"]
}