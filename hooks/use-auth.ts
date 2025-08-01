"use client"

import { useState, useEffect } from "react"
import { msalInstance, loginRequest } from "@/lib/auth-config"
import type { AccountInfo } from "@azure/msal-browser"

export function useAuth() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [user, setUser] = useState<AccountInfo | null>(null)
  const [accessToken, setAccessToken] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const initializeMsal = async () => {
      try {
        await msalInstance.initialize()
        const accounts = msalInstance.getAllAccounts()

        if (accounts.length > 0) {
          setUser(accounts[0])
          setIsAuthenticated(true)

          try {
            const response = await msalInstance.acquireTokenSilent({
              ...loginRequest,
              account: accounts[0],
            })
            // const token = response.accessToken
            // const payload = JSON.parse(atob(token.split('.')[1]))
            // console.log("payload: ", payload)
            setAccessToken(response.accessToken)
          } catch (error) {
            console.error("Failed to acquire token silently:", error)
          }
        }
      } catch (error) {
        console.error("MSAL initialization failed:", error)
      } finally {
        setLoading(false)
      }
    }

    initializeMsal()
  }, [])

  const login = async () => {
    try {
      const response = await msalInstance.loginPopup(loginRequest)
      setUser(response.account)
      setAccessToken(response.accessToken)
      setIsAuthenticated(true)
    } catch (error) {
      console.error("Login failed:", error)
    }
  }

  const logout = async () => {
    try {
      await msalInstance.logoutPopup()
      setUser(null)
      setAccessToken(null)
      setIsAuthenticated(false)
    } catch (error) {
      console.error("Logout failed:", error)
    }
  }

  return {
    isAuthenticated,
    user,
    accessToken,
    loading,
    login,
    logout,
  }
}
