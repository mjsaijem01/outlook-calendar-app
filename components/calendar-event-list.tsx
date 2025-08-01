"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import type { CalendarEvent } from "@/lib/graph-client"
import { Edit, Trash2, MapPin, Clock } from "lucide-react"

interface CalendarEventListProps {
  events: CalendarEvent[]
  onEdit: (event: CalendarEvent) => void
  onDelete: (eventId: string) => void
  loading?: boolean
}

export function CalendarEventList({ events, onEdit, onDelete, loading }: CalendarEventListProps) {
  const formatDateTime = (dateTime: string) => {
    return new Date(dateTime).toLocaleString()
  }

  if (loading) {
    return (
      <div className="space-y-4">
        {[...Array(3)].map((_, i) => (
          <Card key={i} className="animate-pulse">
            <CardContent className="p-6">
              <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
              <div className="h-3 bg-gray-200 rounded w-1/2"></div>
            </CardContent>
          </Card>
        ))}
      </div>
    )
  }

  if (events.length === 0) {
    return (
      <Card>
        <CardContent className="p-6 text-center">
          <p className="text-gray-500">No calendar events found.</p>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-4">
      {events.map((event) => (
        <Card key={event.id}>
          <CardHeader className="pb-3">
            <div className="flex items-start justify-between">
              <CardTitle className="text-lg">{event.subject}</CardTitle>
              <div className="flex gap-2">
                <Button variant="outline" size="sm" onClick={() => onEdit(event)}>
                  <Edit className="h-4 w-4" />
                </Button>
                <Button variant="outline" size="sm" onClick={() => event.id && onDelete(event.id)}>
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent className="pt-0">
            {event.body?.content && <p className="text-gray-600 mb-3">{event.body.content}</p>}

            <div className="flex flex-wrap gap-4 text-sm text-gray-500">
              <div className="flex items-center gap-1">
                <Clock className="h-4 w-4" />
                <span>{formatDateTime(event.start.dateTime)}</span>
              </div>

              {event.location?.displayName && (
                <div className="flex items-center gap-1">
                  <MapPin className="h-4 w-4" />
                  <span>{event.location.displayName}</span>
                </div>
              )}
            </div>

            <div className="mt-3">
              <Badge variant="secondary">{new Date(event.start.dateTime) > new Date() ? "Upcoming" : "Past"}</Badge>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
