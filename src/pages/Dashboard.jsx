import {
  DollarSign,
  Users,
  ShoppingCart,
  TrendingUp,
} from "lucide-react";

import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
} from "recharts";

function Dashboard() {
  const cards = [
    {
      title: "Total Revenue",
      value: "$128,450",
      change: "+12.5%",
      icon: <DollarSign size={26} />,
      color: "bg-green-500",
    },
    {
      title: "Active Users",
      value: "18,240",
      change: "+8.2%",
      icon: <Users size={26} />,
      color: "bg-blue-500",
    },
    {
      title: "Orders",
      value: "4,892",
      change: "+5.4%",
      icon: <ShoppingCart size={26} />,
      color: "bg-purple-500",
    },
    {
      title: "Conversion",
      value: "6.8%",
      change: "+2.1%",
      icon: <TrendingUp size={26} />,
      color: "bg-orange-500",
    },
  ];

  const revenueData = [
  { month: "Jan", revenue: 12000, users: 220 },
  { month: "Feb", revenue: 18000, users: 350 },
  { month: "Mar", revenue: 22000, users: 420 },
  { month: "Apr", revenue: 27000, users: 510 },
  { month: "May", revenue: 32000, users: 630 },
  { month: "Jun", revenue: 38000, users: 720 },
];

const trafficData = [
  { name: "Organic", value: 45 },
  { name: "Direct", value: 25 },
  { name: "Social", value: 20 },
  { name: "Email", value: 10 },
];

const COLORS = [
  "#6366F1",
  "#8B5CF6",
  "#EC4899",
  "#F59E0B",
];

const activities = [
  {
    id: 1,
    user: "John Smith",
    action: "Purchased Pro Plan",
    status: "Completed",
    date: "Today",
  },
  {
    id: 2,
    user: "Emily Johnson",
    action: "Created Account",
    status: "Pending",
    date: "Today",
  },
  {
    id: 3,
    user: "David Brown",
    action: "Requested Refund",
    status: "Cancelled",
    date: "Yesterday",
  },
  {
    id: 4,
    user: "Sophia Wilson",
    action: "Generated Report",
    status: "Completed",
    date: "Yesterday",
  },
];

const topCustomers = [
  {
    name: "Google",
    plan: "Enterprise",
    revenue: "$48,000",
  },
  {
    name: "Microsoft",
    plan: "Business",
    revenue: "$39,500",
  },
  {
    name: "Amazon",
    plan: "Enterprise",
    revenue: "$31,200",
  },
  {
    name: "Netflix",
    plan: "Premium",
    revenue: "$27,800",
  },
];

const tasks = [
  "Finish Monthly Report",
  "Review Customer Feedback",
  "Team Meeting - 2:00 PM",
  "Deploy New Dashboard Update",
];

const settings = JSON.parse(localStorage.getItem("settings"));

const userName = settings?.name || "User";
  return (
    <div className="space-y-8">

      {/* Header */}
      <div className="flex items-center justify-between">

        <div>
          <h1 className="text-4xl font-bold text-slate-800 dark:text-white">
            Dashboard
          </h1>

          <h2 className="text-lg text-slate-400">
  Welcome back, <span className="font-semibold text-white">
    {userName}
  </span> 👋
</h2>
        </div>

      <button
  onClick={() => alert("Report downloaded successfully!")}
  className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-xl font-medium transition"
>
  Download Report
</button>

      </div>

      {/* KPI Cards */}

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">

        {cards.map((card) => (

          <div
            key={card.title}
className="bg-white rounded-2xl shadow-md p-6 hover:shadow-xl transition"          >

            <div className="flex justify-between items-center">

              <div>

                <p className="text-gray-500 text-sm">
                  {card.title}
                </p>

                <h2 className="text-3xl font-bold mt-3 text-slate-800 dark:text-white">
                  {card.value}
                </h2>

                <p className="text-green-500 font-medium mt-2">
                  {card.change}
                </p>

              </div>

              <div
                className={`${card.color} w-14 h-14 rounded-2xl flex items-center justify-center text-white shadow-lg`}
              >
                {card.icon}
              </div>

            </div>

          </div>

        ))}

      </div>

{/* Charts */}

<div className="grid lg:grid-cols-2 gap-6">

  {/* Revenue Chart */}

  <div className="bg-white dark:bg-slate-100 rounded-2xl shadow-md p-6">

    <h2 className="text-xl font-semibold mb-5">
      Revenue Overview
    </h2>

    <ResponsiveContainer width="100%" height={300}>

      <LineChart data={revenueData}>

        <CartesianGrid strokeDasharray="3 3" />

        <XAxis dataKey="month" />

        <YAxis />

        <Tooltip />

        <Line
          type="monotone"
          dataKey="revenue"
          stroke="#6366F1"
          strokeWidth={3}
        />

      </LineChart>

    </ResponsiveContainer>

  </div>

  {/* User Growth */}

  <div className="bg-white dark:bg-slate-100 rounded-2xl shadow-md p-6">

    <h2 className="text-xl font-semibold mb-5">
      User Growth
    </h2>

    <ResponsiveContainer width="100%" height={300}>

      <BarChart data={revenueData}>

        <CartesianGrid strokeDasharray="3 3" />

        <XAxis dataKey="month" />

        <YAxis />

        <Tooltip />

        <Bar
          dataKey="users"
          fill="#8B5CF6"
          radius={[8,8,0,0]}
        />

      </BarChart>

    </ResponsiveContainer>

  </div>

</div>

{/* Traffic */}

<div className="bg-white dark:bg-slate-100 rounded-2xl shadow-md p-6">

  <h2 className="text-xl font-semibold mb-6">
    Traffic Sources
  </h2>

  <ResponsiveContainer width="100%" height={300}>

    <PieChart>

      <Pie
        data={trafficData}
        dataKey="value"
        nameKey="name"
        outerRadius={100}
        label
      >

        {trafficData.map((entry, index) => (
          <Cell
            key={index}
            fill={COLORS[index % COLORS.length]}
          />
        ))}

      </Pie>

      <Tooltip />

    </PieChart>

  </ResponsiveContainer>

</div>

<div className="grid lg:grid-cols-1 mt-8">

  {/* Recent Activity */}

  <div className="lg:col-span-2 bg-white dark:bg-slate-100 rounded-2xl shadow-md p-6">

    <h2 className="text-xl font-semibold mb-5">
      Recent Activity
    </h2>

    <table className="w-full">

      <thead>

        <tr className="text-left border-b">

          <th className="pb-3">User</th>
          <th className="pb-3">Action</th>
          <th className="pb-3">Status</th>
          <th className="pb-3">Date</th>

        </tr>

      </thead>

      <tbody>

        {activities.map((item) => (

          <tr
            key={item.id}
            className="border-b hover:bg-gray-50 dark:hover:bg-slate-800 transition"
          >

            <td className="py-4 font-medium">
              {item.user}
            </td>

            <td>{item.action}</td>

            <td>

              <span
                className={`px-3 py-1 rounded-full text-sm text-white

                ${
                  item.status === "Completed"
                    ? "bg-green-500"
                    : item.status === "Pending"
                    ? "bg-yellow-500"
                    : "bg-red-500"
                }`}
              >

                {item.status}

              </span>

            </td>

            <td>{item.date}</td>

          </tr>

        ))}

      </tbody>

    </table>

  </div>





    {/* <div className="space-y-4">

     <button
  className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-xl transition"
  onClick={() => alert("Generating Report")}
>
  Generate Report
</button>

<button
  className="w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-xl transition"
  onClick={() => alert("Exporting Data...")}
>
  Export Data
</button>

<button
  className="w-full bg-purple-600 hover:bg-purple-700 text-white py-3 rounded-xl transition"
  onClick={() => alert("Customer added successfully.")}
>
  Add Customer
</button>

<button
  className="w-full bg-orange-500 hover:bg-orange-600 text-white py-3 rounded-xl transition"
  onClick={() => alert("Creating campaign")}
>
  Create Campaign
</button>

    </div> */}



</div>

<div className="grid lg:grid-cols-2 gap-6 mt-8">

  {/* Top Customers */}

  <div className="bg-white dark:bg-slate-100 rounded-2xl shadow-md p-6">

    <h2 className="text-xl font-semibold mb-5">
      Top Customers
    </h2>

    <div className="space-y-4">

      {topCustomers.map((customer) => (

        <div
          key={customer.name}
          className="flex justify-between items-center p-4 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition"
        >

          <div>

            <h3 className="font-semibold">
              {customer.name}
            </h3>

            <p className="text-gray-500 text-sm">
              {customer.plan}
            </p>

          </div>

          <span className="font-bold text-indigo-600">
            {customer.revenue}
          </span>

        </div>

      ))}

    </div>

  </div>

  {/* Tasks */}

  <div className="bg-white dark:bg-slate-100 rounded-2xl shadow-md p-6">

    <h2 className="text-xl font-semibold mb-5">
      Today's Tasks
    </h2>

    <div className="space-y-4">

      {tasks.map((task, index) => (

        <div
          key={index}
          className="flex items-center gap-3 p-3 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition"
        >

          <input
            type="checkbox"
            className="w-5 h-5 accent-indigo-600"
          />

          <span>{task}</span>

        </div>

      ))}

    </div>

  </div>

</div>
<footer className="mt-10 text-center text-gray-500 text-sm pb-5">

  © 2026 NexDash Analytics Dashboard

</footer>
    </div>
  );
}

export default Dashboard;