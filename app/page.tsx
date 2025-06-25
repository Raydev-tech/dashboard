"use client"

import { useState } from "react"
import {
  Bell,
  Calendar,
  DollarSign,
  Droplets,
  Home,
  Leaf,
  MapPin,
  Package,
  Settings,
  TrendingUp,
  Users,
  Warehouse,
  Cloud,
  Sun,
  CloudRain,
  AlertTriangle,
  CheckCircle,
  Clock,
  BarChart3,
  Activity,
} from "lucide-react"
import Image from "next/image"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

const sidebarItems = [
  { icon: Home, label: "Dashboard", active: true },
  { icon: Leaf, label: "Crops" },
  { icon: Warehouse, label: "Inventory" },
  { icon: DollarSign, label: "Sales" },
  { icon: Calendar, label: "Schedule" },
  { icon: BarChart3, label: "Analytics" },
  { icon: Users, label: "Workers" },
  { icon: Settings, label: "Settings" },
]

const cropData = [
  { name: "Corn", area: "25 acres", status: "Growing", health: 85, harvest: "Aug 2024" },
  { name: "Soybeans", area: "18 acres", status: "Planted", health: 92, harvest: "Sep 2024" },
  { name: "Wheat", area: "12 acres", status: "Harvested", health: 78, harvest: "Jun 2024" },
  { name: "Tomatoes", area: "8 acres", status: "Growing", health: 88, harvest: "Jul 2024" },
]

const marketPrices = [
  { commodity: "Corn", price: "$4.25", change: "+2.3%", trend: "up" },
  { commodity: "Soybeans", price: "$12.80", change: "-1.2%", trend: "down" },
  { commodity: "Wheat", price: "$6.45", change: "+0.8%", trend: "up" },
  { commodity: "Tomatoes", price: "$2.15", change: "+5.2%", trend: "up" },
]

const recentActivities = [
  { action: "Irrigation scheduled", crop: "Corn Field A", time: "2 hours ago", status: "completed" },
  { action: "Fertilizer applied", crop: "Soybean Field B", time: "1 day ago", status: "completed" },
  { action: "Pest inspection", crop: "Tomato Greenhouse", time: "2 days ago", status: "pending" },
  { action: "Harvest completed", crop: "Wheat Field C", time: "3 days ago", status: "completed" },
]

export default function FarmerDashboard() {
  const [selectedTab, setSelectedTab] = useState("overview")

  return (
    <div className="flex h-screen bg-green-50">
      {/* Sidebar */}
      <div className="w-64 bg-white border-r border-green-200 flex flex-col">
        <div className="p-6 border-b border-green-200">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-green-600 rounded-lg flex items-center justify-center">
              <Leaf className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="font-bold text-lg text-green-800">AgriConnect</h1>
              <p className="text-sm text-green-600">Farm Management</p>
            </div>
          </div>
        </div>

        <nav className="flex-1 p-4">
          <ul className="space-y-2">
            {sidebarItems.map((item, index) => (
              <li key={index}>
                <Button
                  variant={item.active ? "default" : "ghost"}
                  className={`w-full justify-start gap-3 ${
                    item.active ? "bg-green-600 text-white hover:bg-green-700" : "text-green-700 hover:bg-green-100"
                  }`}
                >
                  <item.icon className="w-5 h-5" />
                  {item.label}
                </Button>
              </li>
            ))}
          </ul>
        </nav>

        <div className="p-4 border-t border-green-200">
          <div className="flex items-center gap-3">
            <Image
              src="/placeholder.svg?height=40&width=40"
              alt="Farmer"
              width={40}
              height={40}
              className="rounded-full"
            />
            <div className="flex-1">
              <p className="font-medium text-green-800">John Smith</p>
              <p className="text-sm text-green-600">Green Valley Farm</p>
            </div>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="text-green-600">
                  <Settings className="w-4 h-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuLabel>My Account</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem>Profile</DropdownMenuItem>
                <DropdownMenuItem>Settings</DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem>Sign out</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="bg-white border-b border-green-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-green-800">Farm Dashboard</h1>
              <p className="text-green-600">Welcome back, John! Here's what's happening on your farm today.</p>
            </div>
            <div className="flex items-center gap-4">
              <Button variant="outline" className="border-green-300 text-green-700 hover:bg-green-50">
                <Calendar className="w-4 h-4 mr-2" />
                Today: June 25, 2024
              </Button>
              <Button variant="outline" size="icon" className="border-green-300 text-green-700 hover:bg-green-50">
                <Bell className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </header>

        {/* Dashboard Content */}
        <main className="flex-1 overflow-auto p-6">
          <Tabs value={selectedTab} onValueChange={setSelectedTab} className="space-y-6">
            <TabsList className="bg-green-100">
              <TabsTrigger value="overview" className="data-[state=active]:bg-green-600 data-[state=active]:text-white">
                Overview
              </TabsTrigger>
              <TabsTrigger value="crops" className="data-[state=active]:bg-green-600 data-[state=active]:text-white">
                Crop Management
              </TabsTrigger>
              <TabsTrigger value="weather" className="data-[state=active]:bg-green-600 data-[state=active]:text-white">
                Weather & Irrigation
              </TabsTrigger>
              <TabsTrigger value="market" className="data-[state=active]:bg-green-600 data-[state=active]:text-white">
                Market & Sales
              </TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="space-y-6">
              {/* Key Metrics */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <Card className="border-green-200">
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium text-green-700">Total Farm Area</CardTitle>
                    <MapPin className="h-4 w-4 text-green-600" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-green-800">63 acres</div>
                    <p className="text-xs text-green-600">4 active fields</p>
                  </CardContent>
                </Card>

                <Card className="border-green-200">
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium text-green-700">Monthly Revenue</CardTitle>
                    <DollarSign className="h-4 w-4 text-green-600" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-green-800">$24,580</div>
                    <p className="text-xs text-green-600">+12% from last month</p>
                  </CardContent>
                </Card>

                <Card className="border-green-200">
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium text-green-700">Active Crops</CardTitle>
                    <Leaf className="h-4 w-4 text-green-600" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-green-800">4 types</div>
                    <p className="text-xs text-green-600">All healthy</p>
                  </CardContent>
                </Card>

                <Card className="border-green-200">
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium text-green-700">Weather Alert</CardTitle>
                    <Cloud className="h-4 w-4 text-green-600" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-green-800">75°F</div>
                    <p className="text-xs text-green-600">Rain expected tomorrow</p>
                  </CardContent>
                </Card>
              </div>

              {/* Weather and Quick Actions */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <Card className="lg:col-span-2 border-green-200">
                  <CardHeader>
                    <CardTitle className="text-green-800">Today's Weather</CardTitle>
                    <CardDescription>Current conditions and 5-day forecast</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-4">
                        <Sun className="w-12 h-12 text-yellow-500" />
                        <div>
                          <p className="text-3xl font-bold text-green-800">75°F</p>
                          <p className="text-green-600">Sunny, Light breeze</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-sm text-green-600">Humidity: 65%</p>
                        <p className="text-sm text-green-600">Wind: 8 mph</p>
                        <p className="text-sm text-green-600">UV Index: 6</p>
                      </div>
                    </div>
                    <div className="grid grid-cols-5 gap-2">
                      {[
                        { day: "Today", icon: Sun, temp: "75°F" },
                        { day: "Tomorrow", icon: CloudRain, temp: "68°F" },
                        { day: "Thu", icon: Cloud, temp: "72°F" },
                        { day: "Fri", icon: Sun, temp: "78°F" },
                        { day: "Sat", icon: Sun, temp: "80°F" },
                      ].map((forecast, index) => (
                        <div key={index} className="text-center p-2 rounded-lg bg-green-50">
                          <p className="text-xs text-green-600 mb-1">{forecast.day}</p>
                          <forecast.icon className="w-6 h-6 mx-auto mb-1 text-green-600" />
                          <p className="text-sm font-medium text-green-800">{forecast.temp}</p>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-green-200">
                  <CardHeader>
                    <CardTitle className="text-green-800">Quick Actions</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <Button className="w-full justify-start bg-green-600 hover:bg-green-700">
                      <Droplets className="w-4 h-4 mr-2" />
                      Schedule Irrigation
                    </Button>
                    <Button
                      variant="outline"
                      className="w-full justify-start border-green-300 text-green-700 hover:bg-green-50"
                    >
                      <Package className="w-4 h-4 mr-2" />
                      Record Harvest
                    </Button>
                    <Button
                      variant="outline"
                      className="w-full justify-start border-green-300 text-green-700 hover:bg-green-50"
                    >
                      <Activity className="w-4 h-4 mr-2" />
                      Log Activity
                    </Button>
                    <Button
                      variant="outline"
                      className="w-full justify-start border-green-300 text-green-700 hover:bg-green-50"
                    >
                      <TrendingUp className="w-4 h-4 mr-2" />
                      View Reports
                    </Button>
                  </CardContent>
                </Card>
              </div>

              {/* Recent Activities and Alerts */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card className="border-green-200">
                  <CardHeader>
                    <CardTitle className="text-green-800">Recent Activities</CardTitle>
                    <CardDescription>Latest farm operations and tasks</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {recentActivities.map((activity, index) => (
                        <div key={index} className="flex items-center gap-3 p-3 rounded-lg bg-green-50">
                          {activity.status === "completed" ? (
                            <CheckCircle className="w-5 h-5 text-green-600" />
                          ) : (
                            <Clock className="w-5 h-5 text-yellow-600" />
                          )}
                          <div className="flex-1">
                            <p className="font-medium text-green-800">{activity.action}</p>
                            <p className="text-sm text-green-600">{activity.crop}</p>
                          </div>
                          <p className="text-xs text-green-500">{activity.time}</p>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-green-200">
                  <CardHeader>
                    <CardTitle className="text-green-800">Alerts & Notifications</CardTitle>
                    <CardDescription>Important updates and reminders</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex items-start gap-3 p-3 rounded-lg bg-yellow-50 border border-yellow-200">
                        <AlertTriangle className="w-5 h-5 text-yellow-600 mt-0.5" />
                        <div>
                          <p className="font-medium text-yellow-800">Rain Expected Tomorrow</p>
                          <p className="text-sm text-yellow-700">Consider postponing fertilizer application</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3 p-3 rounded-lg bg-blue-50 border border-blue-200">
                        <Droplets className="w-5 h-5 text-blue-600 mt-0.5" />
                        <div>
                          <p className="font-medium text-blue-800">Irrigation Scheduled</p>
                          <p className="text-sm text-blue-700">Corn Field A - Tomorrow 6:00 AM</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3 p-3 rounded-lg bg-green-50 border border-green-200">
                        <CheckCircle className="w-5 h-5 text-green-600 mt-0.5" />
                        <div>
                          <p className="font-medium text-green-800">Harvest Ready</p>
                          <p className="text-sm text-green-700">Tomatoes in Greenhouse 2 are ready</p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="crops" className="space-y-6">
              <Card className="border-green-200">
                <CardHeader>
                  <CardTitle className="text-green-800">Crop Management</CardTitle>
                  <CardDescription>Monitor and manage all your crops</CardDescription>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Crop</TableHead>
                        <TableHead>Area</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Health</TableHead>
                        <TableHead>Expected Harvest</TableHead>
                        <TableHead>Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {cropData.map((crop, index) => (
                        <TableRow key={index}>
                          <TableCell className="font-medium">{crop.name}</TableCell>
                          <TableCell>{crop.area}</TableCell>
                          <TableCell>
                            <Badge
                              variant={
                                crop.status === "Growing"
                                  ? "default"
                                  : crop.status === "Harvested"
                                    ? "secondary"
                                    : "outline"
                              }
                              className={crop.status === "Growing" ? "bg-green-600" : ""}
                            >
                              {crop.status}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center gap-2">
                              <Progress value={crop.health} className="w-16" />
                              <span className="text-sm">{crop.health}%</span>
                            </div>
                          </TableCell>
                          <TableCell>{crop.harvest}</TableCell>
                          <TableCell>
                            <DropdownMenu>
                              <DropdownMenuTrigger asChild>
                                <Button variant="ghost" size="sm">
                                  Actions
                                </Button>
                              </DropdownMenuTrigger>
                              <DropdownMenuContent>
                                <DropdownMenuItem>View Details</DropdownMenuItem>
                                <DropdownMenuItem>Schedule Task</DropdownMenuItem>
                                <DropdownMenuItem>Record Activity</DropdownMenuItem>
                              </DropdownMenuContent>
                            </DropdownMenu>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="weather" className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card className="border-green-200">
                  <CardHeader>
                    <CardTitle className="text-green-800">Irrigation Schedule</CardTitle>
                    <CardDescription>Manage your irrigation system</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between p-3 rounded-lg bg-green-50">
                        <div>
                          <p className="font-medium text-green-800">Corn Field A</p>
                          <p className="text-sm text-green-600">Next: Tomorrow 6:00 AM</p>
                        </div>
                        <Badge className="bg-green-600">Active</Badge>
                      </div>
                      <div className="flex items-center justify-between p-3 rounded-lg bg-gray-50">
                        <div>
                          <p className="font-medium text-gray-800">Soybean Field B</p>
                          <p className="text-sm text-gray-600">Next: June 27, 5:30 AM</p>
                        </div>
                        <Badge variant="outline">Scheduled</Badge>
                      </div>
                      <div className="flex items-center justify-between p-3 rounded-lg bg-gray-50">
                        <div>
                          <p className="font-medium text-gray-800">Tomato Greenhouse</p>
                          <p className="text-sm text-gray-600">Manual control</p>
                        </div>
                        <Badge variant="secondary">Manual</Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-green-200">
                  <CardHeader>
                    <CardTitle className="text-green-800">Soil Conditions</CardTitle>
                    <CardDescription>Current soil moisture and temperature</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="text-green-700">Soil Moisture</span>
                        <div className="flex items-center gap-2">
                          <Progress value={68} className="w-24" />
                          <span className="text-sm text-green-600">68%</span>
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-green-700">Soil Temperature</span>
                        <span className="text-green-600">72°F</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-green-700">pH Level</span>
                        <span className="text-green-600">6.8</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-green-700">Nutrient Level</span>
                        <div className="flex items-center gap-2">
                          <Progress value={82} className="w-24" />
                          <span className="text-sm text-green-600">Good</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="market" className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card className="border-green-200">
                  <CardHeader>
                    <CardTitle className="text-green-800">Market Prices</CardTitle>
                    <CardDescription>Current commodity prices and trends</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {marketPrices.map((item, index) => (
                        <div key={index} className="flex items-center justify-between p-3 rounded-lg bg-green-50">
                          <div>
                            <p className="font-medium text-green-800">{item.commodity}</p>
                            <p className="text-lg font-bold text-green-700">{item.price}/bushel</p>
                          </div>
                          <div className="text-right">
                            <Badge
                              variant={item.trend === "up" ? "default" : "destructive"}
                              className={item.trend === "up" ? "bg-green-600" : ""}
                            >
                              {item.change}
                            </Badge>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-green-200">
                  <CardHeader>
                    <CardTitle className="text-green-800">Sales Summary</CardTitle>
                    <CardDescription>Your recent sales and revenue</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between p-3 rounded-lg bg-green-50">
                        <div>
                          <p className="font-medium text-green-800">This Month</p>
                          <p className="text-2xl font-bold text-green-700">$24,580</p>
                        </div>
                        <TrendingUp className="w-8 h-8 text-green-600" />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="text-center p-3 rounded-lg bg-gray-50">
                          <p className="text-sm text-gray-600">Total Orders</p>
                          <p className="text-xl font-bold text-gray-800">47</p>
                        </div>
                        <div className="text-center p-3 rounded-lg bg-gray-50">
                          <p className="text-sm text-gray-600">Avg. Order</p>
                          <p className="text-xl font-bold text-gray-800">$523</p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </main>
      </div>
    </div>
  )
}
