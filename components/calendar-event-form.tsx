"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import type { CalendarEvent } from "@/lib/graph-client"

interface CalendarEventFormProps {
  event?: CalendarEvent
  onSubmit: (event: CalendarEvent) => void
  onCancel: () => void
  loading?: boolean
}

export function CalendarEventForm({ event, onSubmit, onCancel, loading }: CalendarEventFormProps) {
  const [formData, setFormData] = useState<CalendarEvent>({
    subject: event?.subject || "",
    body: {
      contentType: "Text",
      content: event?.body?.content || "",
    },
    start: {
      dateTime: event?.start?.dateTime || new Date().toISOString().slice(0, 16),
      timeZone: "UTC",
    },
    end: {
      dateTime: event?.end?.dateTime || new Date(Date.now() + 60 * 60 * 1000).toISOString().slice(0, 16),
      timeZone: "UTC",
    },
    location: {
      displayName: event?.location?.displayName || "",
    },
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSubmit(formData)
  }

  const handleChange = (field: string, value: any) => {
    setFormData((prev) => {
      if (field.includes(".")) {
        const [parent, child] = field.split(".")
        return {
          ...prev,
          [parent]: {
            ...prev[parent as keyof CalendarEvent],
            [child]: value,
          },
        }
      }
      return { ...prev, [field]: value }
    })
  }

  return (
    <Card className="w-full max-w-2xl">
      <CardHeader>
        <CardTitle>{event ? "Edit Event" : "Create New Event"}</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label htmlFor="subject">Subject</Label>
            <Input
              id="subject"
              value={formData.subject}
              onChange={(e) => handleChange("subject", e.target.value)}
              required
            />
          </div>

          <div>
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              value={formData.body.content}
              onChange={(e) => handleChange("body.content", e.target.value)}
              rows={3}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="start">Start Date & Time</Label>
              <Input
                id="start"
                type="datetime-local"
                value={formData.start.dateTime.slice(0, 16)}
                onChange={(e) => handleChange("start.dateTime", e.target.value + ":00.000Z")}
                required
              />
            </div>
            <div>
              <Label htmlFor="end">End Date & Time</Label>
              <Input
                id="end"
                type="datetime-local"
                value={formData.end.dateTime.slice(0, 16)}
                onChange={(e) => handleChange("end.dateTime", e.target.value + ":00.000Z")}
                required
              />
            </div>
          </div>

          <div>
            <Label htmlFor="location">Location</Label>
            <Input
              id="location"
              value={formData.location?.displayName || ""}
              onChange={(e) => handleChange("location.displayName", e.target.value)}
            />
          </div>

          <div className="flex gap-2 pt-4">
            <Button type="submit" disabled={loading}>
              {loading ? "Saving..." : event ? "Update Event" : "Create Event"}
            </Button>
            <Button type="button" variant="outline" onClick={onCancel}>
              Cancel
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}
