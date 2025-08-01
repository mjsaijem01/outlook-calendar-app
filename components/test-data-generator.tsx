"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import type { CalendarEvent } from "@/lib/graph-client"

interface TestDataGeneratorProps {
  onCreateTestEvent: (event: CalendarEvent) => void
  loading?: boolean
}

export function TestDataGenerator({ onCreateTestEvent, loading }: TestDataGeneratorProps) {
  const testEvents: CalendarEvent[] = [
    {
      subject: "Team Standup Meeting",
      body: {
        contentType: "Text",
        content: "Daily standup meeting to discuss progress and blockers",
      },
      start: {
        dateTime: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
        timeZone: "UTC",
      },
      end: {
        dateTime: new Date(Date.now() + 24 * 60 * 60 * 1000 + 30 * 60 * 1000).toISOString(),
        timeZone: "UTC",
      },
      location: {
        displayName: "Conference Room A",
      },
    },
    {
      subject: "Project Review",
      body: {
        contentType: "Text",
        content: "Quarterly project review and planning session",
      },
      start: {
        dateTime: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString(),
        timeZone: "UTC",
      },
      end: {
        dateTime: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000 + 2 * 60 * 60 * 1000).toISOString(),
        timeZone: "UTC",
      },
      location: {
        displayName: "Main Office",
      },
    },
    {
      subject: "Client Presentation",
      body: {
        contentType: "Text",
        content: "Present the new features to the client stakeholders",
      },
      start: {
        dateTime: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString(),
        timeZone: "UTC",
      },
      end: {
        dateTime: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000 + 60 * 60 * 1000).toISOString(),
        timeZone: "UTC",
      },
      location: {
        displayName: "Client Office",
      },
    },
  ]

  return (
    <Card>
      <CardHeader>
        <CardTitle>Test Data Generator</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          <p className="text-sm text-gray-600 mb-4">Create test calendar events with pre-filled dummy data:</p>

          {testEvents.map((event, index) => (
            <div key={index} className="flex items-center justify-between p-3 border rounded">
              <div>
                <h4 className="font-medium">{event.subject}</h4>
                <p className="text-sm text-gray-500">{event.body.content}</p>
              </div>
              <Button size="sm" onClick={() => onCreateTestEvent(event)} disabled={loading}>
                Create
              </Button>
            </div>
          ))}

          <Button
            variant="outline"
            className="w-full bg-transparent"
            onClick={() => {
              testEvents.forEach((event, index) => {
                setTimeout(() => onCreateTestEvent(event), index * 1000)
              })
            }}
            disabled={loading}
          >
            Create All Test Events
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
