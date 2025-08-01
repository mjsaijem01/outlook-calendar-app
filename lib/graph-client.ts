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
        // "Authorization": "Bearer EwBIBMl6BAAUBKgm8k1UswUNwklmy2v7U/S+1fEAAXOnYL8WwlwDjw1PvFs5WzE5RkrMqIWKHdVsJAnjTnMP6HTOBipZcLi689PCD9JIPKWhkRzP38trIi8Z2SI2etwyTRpcHHsXhwERp9boSTyk+HcxMTSLuoXkOzyCdn4UcIGnJP6KjfDswWstrj8GlMOiDMVz1UXhibNW4JbHU1khlkVy2M3chXEgvtJYoFS9DiPmNhK9zofnTtHaT0fThtHCQwLldbDFRkZ888XLnukCrrQTRyaVlXbbpddEHDbGTrtvCGim21Q5DZ5IjhfnP3AiN/svpeZh63ZtqenRXIYJUTL7/bqpPTG40+2OPnA7r5BVC2rILlJ0yTkgcnB9mzYQZgAAED1VkZ7bc/LeqdWeTquf20cQA9vcIU8YuKUHa8hH4lULXMQxzkeykx9jX1ghRcQoclY0DW2M9emvb8UMC7ZGcnUK+JUfVSadYDpvZoHIpNorNoiDY8g3zJStv2Vyq51ErDSDPRkF2Vt93ObUa5F8fua0ECgqd5zdHdrSHAULId9vW8HTLComBOnebKKShovW0OqBEyNgHmAbQ4Smu8xy5dWjOr13U8x+L5+zkye3l+HR007CGZ9HWYGtWzEvsE027lSQi3hOTId642zQeVKERaC2EBHFUujOVKhoMG+yUcNgfsQZWfBiH2sgELigtNfAiRP53FBO3mJ6vqg1aDd5UvgeGzIdInZPv8Se2njWzXfNcPdXDHo+l5zj/+7j6yfr6Jqs1Q60VKxZhPQ6IMGznIRxmNOPCTGTD0OnnZVaFzXiqHd5OHRhKLjAz5Cz+HTklKXforxKP+mDEVLI53i0c9uz5feTzFCWYe1GvDQBvtc3Zj0zcRTSdB8UsmrgOVUVhCAj4LNJ2PM9zd3l/QjBM5IpFHC4zog5z6k4IH5XTSw+uIiHITtBNx4E5IF8Emz07Xn25L+AWRYNkdr/UpWcnBF+kxxTfcPHqU2XEnWfaf3TZn5gm6vdh8hdEiwgtlRD8oCOYxULN9ul6Exz3mLDm8Yi5YR2SFfMUg2aKPQ5sSrDXPbdkraqUBdV13CPKHdNsT6obNToV7ZZRwhNuACPYYfZmPHOVHUq9Sf6qNdKQSfPdPD7ccQx1n6XZS+RnfdeERONjqgz6aOeWhfAJaPtE/XYJ5sC+YR1u5ROzl43KdBUhn39RWQZTUPEu6xijuOF0aewF2MQgbmtPHETuYBI/Q6CjM15ufCkwOQL6p4YUWOYaY1B/QieDDKcS3iSbXrMgvZtwNX/Xpekv0Cmnmh3mUdw/Lp49nSPVHGLDiePh5dL+fVBsegwfdpvztGJPPXf785M7CaZKfDWC+hUGI/pvrUIUVXyZqNvCyStlOLbejaB96/bo5tGXl6a0WQqcV+YMBQ3WKQu0RuOIvBKC6jzelXGHxyGhLNY9Ey8b2M0w7lueatJAw==",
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
