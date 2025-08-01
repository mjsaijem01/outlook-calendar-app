import { getMsalInstance, loginRequest } from "@/lib/auth-config"

export async function checkIfScopesGranted(): Promise<boolean> {

    const msalInstance = await getMsalInstance()
        
    const accounts = msalInstance.getAllAccounts()

    if (accounts.length === 0) return false

    try {
        const response = await msalInstance.acquireTokenSilent({
        ...loginRequest,
        account: accounts[0],
        })

        console.log("response: ", response)

        // If token is returned without error, scopes are granted
        return true
    } catch (error: any) {
        if (error.errorCode === "interaction_required") {
        console.warn("Scopes not granted. User interaction required.")
        } else {
        console.error("Token acquisition error:", error)
        }
        return false
    }
}
