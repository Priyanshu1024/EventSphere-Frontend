import React from 'react'
import {
  Plus,
  Ticket,
  CalendarDays,
  Users,
  ShieldCheck,
  Link2,
  Trash2,
  MapPin,
} from 'lucide-react';
import { Area, AreaChart, CartesianGrid, Pie, PieChart, ResponsiveContainer, Sector, Tooltip, XAxis, YAxis } from 'recharts';
import { Link } from 'react-router';
function EventAnalyticsChart({analytics}) {
  return (
    <div className="space-y-8">
          {/* Analytics Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 bg-white rounded-3xl border border-[#EBE8DF] p-6 shadow-subtle space-y-4">
              <div className="flex items-center justify-between pb-2 border-b border-[#F2EFE8]">
                <div>
                  <h3 className="font-bold text-sm text-stone-900">Community Engagement & Footfall</h3>
                  <p className="text-xs text-stone-500">Attendee registrations across the last 6 months</p>
                </div>
                <span className="text-xs font-semibold px-2.5 py-1 bg-emerald-50 text-emerald-700 rounded-full border border-emerald-100">
                  {analytics.growthLabel}
                </span>
              </div>

              <div className="h-64 w-full flex flex-col justify-between pt-4">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart
                    data={analytics.attendanceTrend}
                    margin={{ top: 10, right: 12, left: -18, bottom: 0 }}
                  >
                    {/* Gradient definition — MUST be inside the chart */}
                    <defs>
                      <linearGradient id="attendeeGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#E65100" stopOpacity={0.35} />
                        <stop offset="100%" stopColor="#E65100" stopOpacity={0} />
                      </linearGradient>
                    </defs>

                    <CartesianGrid
                      strokeDasharray="3 3"
                      vertical={false}
                      stroke="#F2EFE8"
                    />

                    <XAxis
                      dataKey="month"
                      axisLine={false}
                      tickLine={false}
                      tick={{ fill: "#9A9A9A", fontSize: 11 }}
                      dy={8}
                    />

                    <YAxis
                      axisLine={false}
                      tickLine={false}
                      tick={{ fill: "#9A9A9A", fontSize: 11 }}
                      width={40}
                      allowDecimals={false}
                    />

                    <Tooltip
                      cursor={{ stroke: "#E65100", strokeWidth: 1, strokeDasharray: "4 4" }}
                      contentStyle={{
                        backgroundColor: "#FFFFFF",
                        borderRadius: "12px",
                        border: "1px solid #EBE8DF",
                        boxShadow: "0 8px 16px -4px rgba(0,0,0,0.06)",
                        fontSize: "12px",
                        padding: "8px 12px",
                      }}
                      labelStyle={{ color: "#6B6B6B", marginBottom: 4 }}
                      itemStyle={{ color: "#E65100", fontWeight: 600 }}
                    />

                    <Area
                      type="monotone"
                      dataKey="attendees"
                      stroke="#E65100"
                      strokeWidth={2.5}
                      fill="url(#attendeeGrad)"
                      fillOpacity={1}
                      dot={false}
                      activeDot={{
                        r: 5,
                        fill: "#E65100",
                        stroke: "#FFFFFF",
                        strokeWidth: 2,
                      }}
                      animationDuration={600}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="bg-white rounded-3xl border border-[#EBE8DF] p-6 shadow-subtle space-y-4 flex flex-col justify-between">
              <div>
                <h3 className="font-bold text-sm text-stone-900">Category Share</h3>
                <p className="text-xs text-stone-500">Event distribution by discipline</p>
              </div>

              <div className="h-44 w-full flex items-center justify-center">
                <ResponsiveContainer>
                  <PieChart>
                    <Pie
                      data={analytics.categoryDistribution}
                      dataKey={"value"}
                      cx="50%"
                      cy="50%"
                      innerRadius="60%"
                      outerRadius="80%"
                      shape={(props) => (
                        <Sector
                          {...props}
                          fill={props.payload?.color || props.fill}
                        />
                      )}
                    ></Pie>
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "#FFFFFF",
                        borderRadius: "10px",
                        border: "1px solid #EBE8DF",
                        fontSize: "11px",
                      }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>

              <div className="space-y-1.5 pt-2 border-t border-[#F2EFE8]">
                {
                  analytics.categoryDistribution.map((data) => {
                    return <div key={data.name} className="flex items-center justify-between text-xs">
                      <div className="flex items-center gap-2">
                        <span
                          className="w-2.5 h-2.5 rounded-full"
                          style={{ backgroundColor: data.color || '#E65100' }}
                        />
                        <span className="text-stone-700 truncate max-w-32.5">{data.name}</span>
                      </div>
                      <span className="font-semibold text-stone-900">{data.value} % </span>
                    </div>
                  })
                }

              </div>
            </div>
          </div>

          {/* My Created Events Table/List */}
          
        </div>
  )
}

export default EventAnalyticsChart