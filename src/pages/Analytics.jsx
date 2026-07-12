import { useState } from "react";
import {
  TrendingUp,
  Users,
  MousePointerClick,
  DollarSign,
  Calendar,
  Download,
} from "lucide-react";

import {
  ResponsiveContainer,
  LineChart,
  Line,
  CartesianGrid,
  Tooltip,
  XAxis,
  YAxis,
  BarChart,
  Bar,
} from "recharts";

function Analytics() {

  const [period, setPeriod] = useState("Last 12 Months");

  const stats = [
    {
      title: "Revenue",
      value: "$248,320",
      growth: "+14.2%",
      icon: DollarSign,
      color: "bg-indigo-500",
    },
    {
      title: "Visitors",
      value: "92,480",
      growth: "+18.5%",
      icon: Users,
      color: "bg-blue-500",
    },
    {
      title: "Conversions",
      value: "8.7%",
      growth: "+2.3%",
      icon: TrendingUp,
      color: "bg-green-500",
    },
    {
      title: "CTR",
      value: "4.9%",
      growth: "+0.8%",
      icon: MousePointerClick,
      color: "bg-orange-500",
    },
  ];

  const revenueData = [
    { month: "Jan", revenue: 12000 },
    { month: "Feb", revenue: 18000 },
    { month: "Mar", revenue: 24000 },
    { month: "Apr", revenue: 30000 },
    { month: "May", revenue: 37000 },
    { month: "Jun", revenue: 43000 },
    { month: "Jul", revenue: 51000 },
    { month: "Aug", revenue: 62000 },
    { month: "Sep", revenue: 71000 },
    { month: "Oct", revenue: 79000 },
    { month: "Nov", revenue: 86000 },
    { month: "Dec", revenue: 94000 },
  ];

  const visitorsData = [
    { month: "Jan", users: 300 },
    { month: "Feb", users: 520 },
    { month: "Mar", users: 680 },
    { month: "Apr", users: 850 },
    { month: "May", users: 1030 },
    { month: "Jun", users: 1240 },
    { month: "Jul", users: 1410 },
    { month: "Aug", users: 1620 },
    { month: "Sep", users: 1810 },
    { month: "Oct", users: 2050 },
    { month: "Nov", users: 2230 },
    { month: "Dec", users: 2480 },
  ];

  const exportCSV = () => {

    const csv = [
      ["Month", "Revenue", "Visitors"],

      ...revenueData.map((item, index) => [
        item.month,
        item.revenue,
        visitorsData[index].users,
      ]),
    ]
      .map((row) => row.join(","))
      .join("\n");

    const blob = new Blob([csv], {
      type: "text/csv",
    });

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");

    link.href = url;

    link.download = "analytics-report.csv";

    link.click();

  };

  return (

    <div className="space-y-8">

      {/* Header */}

      <div className="flex flex-col lg:flex-row justify-between items-center">

        <div>

          <h1 className="text-4xl font-bold text-slate-800 dark:text-white">
            Analytics
          </h1>

          <p className="text-gray-500 mt-2">
            Track business growth and performance
          </p>

        </div>

        <div className="flex gap-3 mt-4 lg:mt-0">

          <select
            value={period}
            onChange={(e) => setPeriod(e.target.value)}
            className="bg-white border px-5 py-3 rounded-xl shadow-sm"
          >
            <option>Last 7 Days</option>
            <option>Last 30 Days</option>
            <option>Last 6 Months</option>
            <option>Last 12 Months</option>
          </select>

          <button
            onClick={exportCSV}
            className="flex items-center gap-2 bg-indigo-600 text-white px-5 py-3 rounded-xl hover:bg-indigo-700 transition"
          >
            <Download size={18} />
            Export CSV
          </button>

        </div>

      </div>

      {/* KPI Cards */}

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">

        {stats.map((item) => {

          const Icon = item.icon;

          return (

            <div
              key={item.title}
              className="bg-white rounded-2xl shadow-md p-6 hover:shadow-xl transition"
            >

              <div className="flex justify-between">

                <div>

                  <p className="text-gray-500">
                    {item.title}
                  </p>

                  <h2 className="text-3xl font-bold mt-2">
                    {item.value}
                  </h2>

                  <p className="text-green-500 mt-3 font-semibold">
                    {item.growth}
                  </p>

                </div>

                <div
                  className={`${item.color} w-14 h-14 rounded-xl flex items-center justify-center text-white`}
                >
                  <Icon size={26} />
                </div>

              </div>

            </div>

          );

        })}

      </div>

      {/* Charts */}

      <div className="grid lg:grid-cols-2 gap-6">

        {/* Revenue Chart */}

        <div className="bg-white rounded-2xl shadow-md p-6">

          <div className="flex items-center justify-between mb-6">

            <div>

              <h2 className="text-xl font-bold">
                Revenue Trend
              </h2>

              <p className="text-gray-500 text-sm mt-1">
                Revenue generated over {period.toLowerCase()}
              </p>

            </div>

            <div className="bg-indigo-100 text-indigo-700 px-4 py-2 rounded-lg text-sm font-medium">

              Revenue

            </div>

          </div>

          <ResponsiveContainer
            width="100%"
            height={320}
          >

            <LineChart data={revenueData}>

              <CartesianGrid
                strokeDasharray="4 4"
                stroke="#E5E7EB"
              />

              <XAxis
                dataKey="month"
              />

              <YAxis />

              <Tooltip />

              <Line
                type="monotone"
                dataKey="revenue"
                stroke="#4F46E5"
                strokeWidth={4}
                dot={{
                  r:5,
                  fill:"#4F46E5"
                }}
                activeDot={{
                  r:8
                }}
              />

            </LineChart>

          </ResponsiveContainer>

        </div>

        {/* Visitor Chart */}

        <div className="bg-white rounded-2xl shadow-md p-6">

          <div className="flex items-center justify-between mb-6">

            <div>

              <h2 className="text-xl font-bold">
                Visitor Growth
              </h2>

              <p className="text-gray-500 text-sm mt-1">
                Monthly visitors
              </p>

            </div>

            <div className="bg-blue-100 text-blue-700 px-4 py-2 rounded-lg text-sm font-medium">

              Visitors

            </div>

          </div>

          <ResponsiveContainer
            width="100%"
            height={320}
          >

            <BarChart data={visitorsData}>

              <CartesianGrid
                strokeDasharray="4 4"
                stroke="#E5E7EB"
              />

              <XAxis
                dataKey="month"
              />

              <YAxis />

              <Tooltip />

              <Bar
                dataKey="users"
                fill="#2563EB"
                radius={[8,8,0,0]}
              />

            </BarChart>

          </ResponsiveContainer>

        </div>

      </div>

      {/* Performance & Insights */}

      <div className="grid lg:grid-cols-3 gap-6">

        {/* Top Traffic Channels */}

        <div className="bg-white rounded-2xl shadow-md p-6">

          <h2 className="text-xl font-bold mb-6">
            Top Traffic Channels
          </h2>

          {[
            { name: "Organic Search", value: 68 },
            { name: "Social Media", value: 52 },
            { name: "Email Marketing", value: 43 },
            { name: "Direct Traffic", value: 37 },
          ].map((item) => (

            <div key={item.name} className="mb-5">

              <div className="flex justify-between mb-2">

                <span className="font-medium">
                  {item.name}
                </span>

                <span className="font-semibold text-indigo-600">
                  {item.value}%
                </span>

              </div>

              <div className="w-full h-2 bg-gray-200 rounded-full">

                <div
                  className="h-2 rounded-full bg-indigo-600"
                  style={{ width: `${item.value}%` }}
                />

              </div>

            </div>

          ))}

        </div>

        {/* Weekly Performance */}

        <div className="bg-white rounded-2xl shadow-md p-6">

          <h2 className="text-xl font-bold mb-6">
            Weekly Performance
          </h2>

          <div className="space-y-5">

            {[
              {
                title: "Sales",
                value: "+18%",
                color: "text-green-600",
              },
              {
                title: "Revenue",
                value: "+12%",
                color: "text-green-600",
              },
              {
                title: "Visitors",
                value: "+21%",
                color: "text-green-600",
              },
              {
                title: "Bounce Rate",
                value: "-6%",
                color: "text-red-500",
              },
            ].map((item) => (

              <div
                key={item.title}
                className="flex justify-between items-center"
              >

                <span>
                  {item.title}
                </span>

                <span className={`font-semibold ${item.color}`}>
                  {item.value}
                </span>

              </div>

            ))}

          </div>

        </div>

        {/* AI Insights */}

        <div className="bg-linear-to-r from-indigo-600 to-purple-600 text-white rounded-2xl shadow-lg p-6">

          <h2 className="text-xl font-bold mb-5">
            AI Insights
          </h2>

          <ul className="space-y-4">

            <li>
              🚀 Revenue increased by
              <strong> 14%</strong> compared to the previous period.
            </li>

            <li>
              📈 Organic Search is driving the highest traffic.
            </li>

            <li>
              👥 User engagement improved significantly this month.
            </li>

            <li>
              💰 Conversion rate is above the business target.
            </li>

          </ul>

        </div>

      </div>

      {/* Summary Cards */}

      <div className="grid md:grid-cols-3 gap-6">

        <div className="bg-white rounded-2xl shadow-md p-6">

          <h3 className="text-gray-500">
            Average Session Duration
          </h3>

          <h1 className="text-4xl font-bold mt-3">
            6m 42s
          </h1>

        </div>

        <div className="bg-white rounded-2xl shadow-md p-6">

          <h3 className="text-gray-500">
            Returning Visitors
          </h3>

          <h1 className="text-4xl font-bold mt-3">
            74%
          </h1>

        </div>

        <div className="bg-white rounded-2xl shadow-md p-6">

          <h3 className="text-gray-500">
            Customer Satisfaction
          </h3>

          <h1 className="text-4xl font-bold mt-3">
            ⭐ 4.9 / 5
          </h1>

        </div>

      </div>

      {/* Bottom CTA */}

      <div className="bg-indigo-600 rounded-2xl p-8 text-white flex flex-col lg:flex-row justify-between items-center">

        <div>

          <h2 className="text-2xl font-bold">
            Need a detailed analytics report?
          </h2>

          <p className="mt-2 text-indigo-100">
            Download the analytics data in CSV format for further analysis.
          </p>

        </div>

        <button
          onClick={exportCSV}
          className="mt-5 lg:mt-0 bg-white text-indigo-600 px-6 py-3 rounded-xl font-semibold hover:bg-gray-100 transition"
        >

          Generate Report

        </button>

      </div>

    </div>

  );

}

export default Analytics;