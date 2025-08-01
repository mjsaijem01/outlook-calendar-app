import { PublicClientApplication } from "@azure/msal-browser"

const msalConfig = {
  auth: {
    clientId: `${process.env.NEXT_PUBLIC_AZURE_CLIENT_ID}`,
    authority: `https://login.microsoftonline.com/${process.env.NEXT_PUBLIC_AZURE_TENANT_ID}`,
    redirectUri: typeof window !== "undefined" ? window.location.origin : "http://localhost:3000",
    // redirectUri: "http://localhost:3000/api/auth/callback/azure-ad"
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

// export const loginRequest = {
//   scopes: ["https://graph.microsoft.com/User.Read", "https://graph.microsoft.com/Calendars.ReadWrite"]
// }

export const loginRequest = {
  scopes: [
    "openid",
    "profile",
    "email",
    "offline_access",
    "User.Read",
    "Calendars.ReadWrite",
    "Calendars.Read"
  ],
}