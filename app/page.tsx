"use client"

import { useState, useEffect, useMemo } from "react"
import { useAuth } from "@/hooks/use-auth"
import { AuthGuard } from "@/components/auth-guard"
import { CalendarEventForm } from "@/components/calendar-event-form"
import { CalendarEventList } from "@/components/calendar-event-list"
import { TestDataGenerator } from "@/components/test-data-generator"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { GraphClient, type CalendarEvent } from "@/lib/graph-client"
import { Plus, LogOut, User } from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import { checkIfScopesGranted } from "@/hooks/use-granted"
import { loginRequest, msalInstance } from "@/lib/auth-config"

export default function HomePage() {
  const { user, accessToken, logout } = useAuth()
  const { toast } = useToast()
  const [events, setEvents] = useState<CalendarEvent[]>([])
  const [loading, setLoading] = useState(false)
  const [showForm, setShowForm] = useState(false)
  const [editingEvent, setEditingEvent] = useState<CalendarEvent | null>(null)

  // const graphClient = accessToken ? new GraphClient(accessToken) : null
  const graphClient = useMemo(() => {
    return accessToken ? new GraphClient(accessToken) : null
  }, [accessToken])


  const loadEvents = async () => {
    if (!graphClient) return

    setLoading(true)
    try {
      console.log("accessToken: ", accessToken);
      const response = await graphClient.getCalendarEvents()
      setEvents(response.value || [])
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to load calendar events",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (accessToken) {
      loadEvents()
    }
  }, [accessToken])

  const handleCreateEvent = async (event: CalendarEvent) => {
    if (!graphClient) return

    setLoading(true)
    try {
      await graphClient.createCalendarEvent(event)
      toast({
        title: "Success",
        description: "Event created successfully",
      })
      setShowForm(false)
      loadEvents()
    } catch (error) {
      console.log("error: ", error)
      toast({
        title: "Error",
        description: "Failed to create event",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  const handleUpdateEvent = async (event: CalendarEvent) => {
    if (!graphClient || !editingEvent?.id) return

    setLoading(true)
    try {
      await graphClient.updateCalendarEvent(editingEvent.id, event)
      toast({
        title: "Success",
        description: "Event updated successfully",
      })
      setEditingEvent(null)
      loadEvents()
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to update event",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  const handleDeleteEvent = async (eventId: string) => {
    if (!graphClient) return

    setLoading(true)
    try {
      await graphClient.deleteCalendarEvent(eventId)
      toast({
        title: "Success",
        description: "Event deleted successfully",
      })
      loadEvents()
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to delete event",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  const handleEditEvent = (event: CalendarEvent) => {
    setEditingEvent(event)
    setShowForm(false)
  }

  useEffect(() => {
    checkIfScopesGranted().then((granted) => {
      console.log("granted: ", granted)
      // if (!granted) {
      //   console.log("Redirecting to login to re-consent scopes...")
      //   msalInstance.loginRedirect(loginRequest)
      //   // msalInstance.loginRedirect({
      //   //   ...loginRequest,
      //   //   prompt: "consent",
      //   // })
      // }
    })
  }, [])

  return (
    <AuthGuard>
      <div className="min-h-screen bg-gray-50">
        {/* Header */}
        <header className="bg-white shadow-sm border-b">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
              <h1 className="text-xl font-semibold">Outlook Calendar Manager</h1>

              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <User className="h-4 w-4" />
                  <span className="text-sm">{user?.name}</span>
                </div>
                <Button variant="outline" size="sm" onClick={logout}>
                  <LogOut className="h-4 w-4 mr-2" />
                  Sign Out
                </Button>
              </div>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Tabs defaultValue="events" className="space-y-6">
            <TabsList>
              <TabsTrigger value="events">Calendar Events</TabsTrigger>
              <TabsTrigger value="test">Test Data</TabsTrigger>
            </TabsList>

            <TabsContent value="events" className="space-y-6">
              {/* Action Bar */}
              <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold">Your Calendar Events</h2>
                <Button onClick={() => setShowForm(true)}>
                  <Plus className="h-4 w-4 mr-2" />
                  New Event
                </Button>
              </div>

              {/* Form */}
              {(showForm || editingEvent) && (
                <div className="flex justify-center">
                  <CalendarEventForm
                    event={editingEvent || undefined}
                    onSubmit={editingEvent ? handleUpdateEvent : handleCreateEvent}
                    onCancel={() => {
                      setShowForm(false)
                      setEditingEvent(null)
                    }}
                    loading={loading}
                  />
                </div>
              )}

              {/* Events List */}
              <CalendarEventList
                events={events}
                onEdit={handleEditEvent}
                onDelete={handleDeleteEvent}
                loading={loading}
              />
            </TabsContent>

            <TabsContent value="test" className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <TestDataGenerator onCreateTestEvent={handleCreateEvent} loading={loading} />

                <Card>
                  <CardHeader>
                    <CardTitle>API Information</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <h4 className="font-medium mb-2">Available Endpoints:</h4>
                      <ul className="text-sm space-y-1 text-gray-600">
                        <li>• GET /me/events - List calendar events</li>
                        <li>• POST /me/events - Create new event</li>
                        <li>• PATCH /me/events/{"{id}"} - Update event</li>
                        <li>• DELETE /me/events/{"{id}"} - Delete event</li>
                      </ul>
                    </div>

                    <div>
                      <h4 className="font-medium mb-2">Authentication:</h4>
                      <p className="text-sm text-gray-600">Using Microsoft Graph API with OAuth 2.0 authentication</p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </main>
      </div>
    </AuthGuard>
  )
}
