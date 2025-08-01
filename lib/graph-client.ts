export interface CalendarEvent {
  id?: string
  subject: string
  body: {
    contentType: "HTML" | "Text"
    content: string
  }
  start: {
    dateTime: string
    timeZone: string
  }
  end: {
    dateTime: string
    timeZone: string
  }
  location?: {
    displayName: string
  }
  attendees?: Array<{
    emailAddress: {
      address: string
      name?: string
    }
  }>
}

export class GraphClient {
  private accessToken: string

  constructor(accessToken: string) {
    this.accessToken = accessToken
  }

  private async makeRequest(endpoint: string, method = "GET", body?: any) {
    const response = await fetch(`https://graph.microsoft.com/v1.0${endpoint}`, {
      method,
      headers: {
        Authorization: `Bearer ${this.accessToken}`,
        "Content-Type": "application/json",
      },
      body: body ? JSON.stringify(body) : undefined,
    })
    if (!response.ok) {
      throw new Error(`Graph API error: ${response.status} ${response.statusText}`)
    }

    return response.json()
  }

  async getCalendarEvents() {
    return this.makeRequest("/me/events?$top=50&$orderby=start/dateTime")
  }

  async createCalendarEvent(event: CalendarEvent) {
    return this.makeRequest("/me/events", "POST", event)
  }

  async updateCalendarEvent(eventId: string, event: Partial<CalendarEvent>) {
    return this.makeRequest(`/me/events/${eventId}`, "PATCH", event)
  }

  async deleteCalendarEvent(eventId: string) {
    return this.makeRequest(`/me/events/${eventId}`, "DELETE")
  }

  async getUserProfile() {
    return this.makeRequest("/me")
  }
}