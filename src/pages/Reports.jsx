import { useState } from "react";
import {
  FileText,
  Download,
  Calendar,
  Clock,
  CheckCircle,
  Search,
} from "lucide-react";

function Reports() {

  const [search, setSearch] = useState("");

  const reports = [
    {
      id: 1,
      name: "Monthly Sales Report",
      category: "Sales",
      date: "01 Jun 2026",
      status: "Completed",
    },
    {
      id: 2,
      name: "Customer Analytics",
      category: "Analytics",
      date: "05 Jun 2026",
      status: "Completed",
    },
    {
      id: 3,
      name: "Revenue Summary",
      category: "Finance",
      date: "10 Jun 2026",
      status: "Scheduled",
    },
    {
      id: 4,
      name: "Marketing Campaign",
      category: "Marketing",
      date: "15 Jun 2026",
      status: "Pending",
    },
    {
      id: 5,
      name: "Website Performance",
      category: "Performance",
      date: "18 Jun 2026",
      status: "Completed",
    },
  ];

  const filteredReports = reports.filter((report) =>
    (
      report.name +
      report.category +
      report.status
    )
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const exportCSV = () => {

    const csv = [
      ["Report","Category","Date","Status"],

      ...filteredReports.map((report)=>[
        report.name,
        report.category,
        report.date,
        report.status,
      ]),
    ]
      .map((row)=>row.join(","))
      .join("\n");

    const blob = new Blob([csv],{
      type:"text/csv"
    });

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");

    link.href = url;

    link.download = "reports.csv";

    link.click();

  };

  return (

    <div className="space-y-8">

      {/* Header */}

      <div className="flex flex-col lg:flex-row justify-between items-center gap-4">

        <div>

          <h1 className="text-4xl font-bold text-slate-800 dark:text-white">
            Reports
          </h1>

          <p className="text-gray-500 mt-2">
            Download and manage business reports.
          </p>

        </div>

        <div className="flex gap-3">

          <div className="relative">

            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />

            <input
              value={search}
              onChange={(e)=>setSearch(e.target.value)}
              placeholder="Search reports..."
              className="pl-10 pr-4 py-3 border rounded-xl bg-white"
            />

          </div>

          <button
            onClick={exportCSV}
            className="flex items-center gap-2 bg-indigo-600 text-white px-5 py-3 rounded-xl hover:bg-indigo-700 transition"
          >

            <Download size={18}/>

            Report

          </button>

        </div>

      </div>

      {/* Statistics */}

      <div className="grid md:grid-cols-4 gap-6">

        <div className="bg-white rounded-2xl shadow-md p-6">

          <FileText className="text-indigo-600 mb-3"/>

          <p className="text-gray-500">
            Total Reports
          </p>

          <h2 className="text-3xl font-bold mt-2">
            {reports.length}
          </h2>

        </div>

        <div className="bg-white rounded-2xl shadow-md p-6">

          <CheckCircle className="text-green-600 mb-3"/>

          <p className="text-gray-500">
            Completed
          </p>

          <h2 className="text-3xl font-bold mt-2">

            {reports.filter(r=>r.status==="Completed").length}

          </h2>

        </div>

        <div className="bg-white rounded-2xl shadow-md p-6">

          <Clock className="text-yellow-500 mb-3"/>

          <p className="text-gray-500">
            Pending
          </p>

          <h2 className="text-3xl font-bold mt-2">

            {reports.filter(r=>r.status==="Pending").length}

          </h2>

        </div>

        <div className="bg-white rounded-2xl shadow-md p-6">

          <Calendar className="text-blue-500 mb-3"/>

          <p className="text-gray-500">
            Scheduled
          </p>

          <h2 className="text-3xl font-bold mt-2">

            {reports.filter(r=>r.status==="Scheduled").length}

          </h2>

        </div>

      </div>

      {/* Reports Table */}

      <div className="bg-white rounded-2xl shadow-md overflow-hidden">

        <table className="w-full">

          <thead className="bg-gray-100">

            <tr>

              <th className="text-left p-4">Report</th>

              <th className="text-left p-4">Category</th>

              <th className="text-left p-4">Created</th>

              <th className="text-left p-4">Status</th>

              <th className="text-center p-4">Actions</th>

            </tr>

          </thead>

          <tbody>

            {filteredReports.length === 0 ? (

              <tr>

                <td
                  colSpan="5"
                  className="text-center py-10 text-gray-500"
                >
                  No reports found.
                </td>

              </tr>

            ) : (

              filteredReports.map((report) => (

                <tr
                  key={report.id}
                  className="border-t hover:bg-gray-50 transition"
                >

                  <td className="p-4">

                    <div>

                      <h3 className="font-semibold">
                        {report.name}
                      </h3>

                      <p className="text-sm text-gray-500">
                        Report #{report.id}
                      </p>

                    </div>

                  </td>

                  <td className="p-4">
                    {report.category}
                  </td>

                  <td className="p-4">
                    {report.date}
                  </td>

                  <td className="p-4">

                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium text-white ${
                        report.status === "Completed"
                          ? "bg-green-500"
                          : report.status === "Pending"
                          ? "bg-yellow-500"
                          : "bg-blue-500"
                      }`}
                    >
                      {report.status}
                    </span>

                  </td>

                  <td className="p-4">

                    <div className="flex justify-center gap-2">

                      <button
                        onClick={() =>
                          alert(
                            `Viewing ${report.name}`
                          )
                        }
                        className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-2 rounded-lg text-sm transition"
                      >
                        View
                      </button>

                      <button
                        onClick={() =>
                          alert(
                            `Downloading ${report.name}`
                          )
                        }
                        className="bg-indigo-600 hover:bg-indigo-700 text-white px-3 py-2 rounded-lg text-sm transition"
                      >
                        Download
                      </button>

                    </div>

                  </td>

                </tr>

              ))

            )}

          </tbody>

        </table>

      </div>

      {/* Scheduled Reports */}

      <div className="grid lg:grid-cols-2 gap-6">

        {/* Scheduled Reports */}

        <div className="bg-white rounded-2xl shadow-md p-6">

          <div className="flex justify-between items-center mb-6">

            <h2 className="text-xl font-bold">
              Scheduled Reports
            </h2>

            <span className="text-sm text-indigo-600 font-medium">
              Upcoming
            </span>

          </div>

          {[
            {
              title: "Weekly Revenue Summary",
              date: "Every Monday",
            },
            {
              title: "Customer Growth Report",
              date: "1st of every month",
            },
            {
              title: "Marketing Performance",
              date: "Every Friday",
            },
            {
              title: "Financial Report",
              date: "Last day of month",
            },
          ].map((item) => (

            <div
              key={item.title}
              className="flex justify-between items-center py-4 border-b last:border-none"
            >

              <div>

                <h3 className="font-semibold">
                  {item.title}
                </h3>

                <p className="text-sm text-gray-500">
                  {item.date}
                </p>

              </div>

              <Calendar
                size={20}
                className="text-indigo-600"
              />

            </div>

          ))}

        </div>

        {/* Export Summary */}

        <div className="bg-linear-to-r from-indigo-600 to-purple-600 rounded-2xl text-white p-8 shadow-lg">

          <h2 className="text-2xl font-bold">
            Export Summary
          </h2>

          <p className="text-indigo-100 mt-2">
            Reports successfully exported this month.
          </p>

          <div className="mt-8">

            <h1 className="text-6xl font-bold">
              92%
            </h1>

            <div className="w-full h-3 bg-indigo-300 rounded-full mt-6">

              <div
                className="h-3 rounded-full bg-white"
                style={{ width: "92%" }}
              />

            </div>

          </div>

          <button
            onClick={() => {

              const today = new Date().toLocaleDateString();

              const csv =
                `Generated Report\nDate,${today}\nStatus,Completed`;

              const blob = new Blob([csv], {
                type: "text/csv",
              });

              const url = URL.createObjectURL(blob);

              const link = document.createElement("a");

              link.href = url;

              link.download = "generated-report.csv";

              link.click();

            }}
            className="mt-8 bg-white text-indigo-600 px-6 py-3 rounded-xl font-semibold hover:bg-gray-100 transition"
          >

            Generate New Report

          </button>

        </div>

      </div>

      {/* Recent Activity */}

      <div className="bg-white rounded-2xl shadow-md p-6">

        <h2 className="text-xl font-bold mb-6">
          Recent Report Activity
        </h2>

        <div className="space-y-5">

          {[
            "Monthly Sales Report downloaded.",
            "Customer Analytics exported.",
            "Revenue Summary scheduled.",
            "Website Performance report completed.",
          ].map((activity, index) => (

            <div
              key={index}
              className="flex items-center gap-4"
            >

              <div className="w-3 h-3 rounded-full bg-indigo-600"></div>

              <p className="text-gray-700">
                {activity}
              </p>

            </div>

          ))}

        </div>

      </div>

      {/* Footer */}

      <div className="border-t pt-6 text-center text-gray-500">

        Reports Module • Export reports in CSV format • SaaS Dashboard

      </div>

    </div>

  );

}

export default Reports;