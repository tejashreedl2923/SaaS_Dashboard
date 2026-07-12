import { Search, Plus, Filter, Users } from "lucide-react";
import { useState} from "react";
import CustomerModel from "../components/CustomerModel";
import { useApp } from "../components/AppContext";
import { useNotification } from "../context/NotificationContext";
function Customers() {

  const { customers, setCustomers } = useApp();

  const { addNotification } = useNotification();

  const [search, setSearch] = useState("");

  const [statusFilter, setStatusFilter] = useState("All");

  const [modelOpen, setModelOpen] = useState(false);

  const [editingCustomer, setEditingCustomer] = useState(null);

  const filteredCustomers = customers.filter((customer) => {

  
  const matchesSearch =
    (
      customer.name +
      customer.company +
      customer.email
    )
      .toLowerCase()
      .includes(search.toLowerCase());

  const matchesStatus =
    statusFilter === "All"
      ? true
      : customer.status === statusFilter;

  return matchesSearch && matchesStatus;

});

const handleSaveCustomer = (customer) => {

const duplicate = customers.some((c) => {

  if (editingCustomer) {

    return (
      c.email.trim().toLowerCase() ===
        customer.email.trim().toLowerCase() &&
      c.id !== editingCustomer.id
    );

  }

  return (
    c.email.trim().toLowerCase() ===
    customer.email.trim().toLowerCase()
  );

});

  if (duplicate) {

    alert("Email already exists.");

    return false;

  }

  if (editingCustomer) {

    setCustomers((prev) =>
      prev.map((item) =>
        item.id === editingCustomer.id
          ? {
              ...customer,
              id: editingCustomer.id,
              joined: editingCustomer.joined,
            }
          : item
      )
    );

    // Notification for Update
    addNotification(
      "Customer Updated",
      `${customer.name} was updated successfully.`
    );

  } else {

    setCustomers((prev) => [

      ...prev,

      {
        ...customer,
        id: Date.now(),
        joined: new Date().toLocaleDateString(),
      },

    ]);

    // Notification for Add
    addNotification(
      "Customer Added",
      `${customer.name} was added successfully.`
    );

  }

  setEditingCustomer(null);

  setModelOpen(false);

  return true;

};

const handleDelete = (id) => {

  const customer = customers.find((c) => c.id === id);

  setCustomers((prev) =>
    prev.filter((item) => item.id !== id)
  );

  addNotification(
    "Customer Deleted",
    `${customer?.name || "Customer"} was deleted.`
  );

};

  const handleEdit = (customer) => {

    setEditingCustomer(customer);

    setModelOpen(true);

  };

  return (
    <div className="space-y-8">

      {/* Header */}

      <div className="flex flex-col lg:flex-row justify-between items-center">

        <div>

          <h1 className="text-4xl font-bold text-slate-800 dark:text-white">
            Customers
          </h1>

          <p className="text-gray-500 mt-2">
            Manage all your customers in one place.
          </p>

        </div>

      <button
  onClick={() => {
    setEditingCustomer(null);
    setModelOpen(true);
  }}
  className="mt-5 lg:mt-0 flex items-center gap-2 bg-indigo-600 text-white px-5 py-3 rounded-xl hover:bg-indigo-700 transition"
>
  <Plus size={18} />
  Add Customer
</button>

      </div>

      {/* Stats */}

      <div className="grid md:grid-cols-4 gap-6">

        <div className="bg-white rounded-2xl shadow-md p-6">
          <Users className="text-indigo-600 mb-3" />
          <p className="text-gray-500">Total Customers</p>
<h2 className="text-3xl font-bold mt-2">
  {customers.length}
</h2>        </div>

        <div className="bg-white rounded-2xl shadow-md p-6">
<p className="text-gray-500">Active</p>

<h2 className="text-3xl font-bold mt-2">
  {customers.filter(c => c.status === "Active").length}
</h2>       </div>

        <div className="bg-white rounded-2xl shadow-md p-6">
<p className="text-gray-500">Inactive</p>

<h2 className="text-3xl font-bold mt-2">
  {customers.filter(c => c.status === "Inactive").length}
</h2>    </div>

        <div className="bg-white rounded-2xl shadow-md p-6">
<p className="text-gray-500">Revenue</p>

<h2 className="text-3xl font-bold mt-2">
  $
  {customers
    .reduce((sum, customer) => {
      const value = Number(
        customer.revenue.replace(/[$,]/g, "")
      );
      return sum + value;
    }, 0)
    .toLocaleString()}
</h2>       </div>

      </div>

      {/* Search */}

      <div className="bg-white rounded-2xl shadow-md p-5 flex flex-col lg:flex-row justify-between gap-4">

        <div className="relative w-full lg:w-96">

          <Search
            className="absolute left-4 top-3.5 text-gray-400"
            size={18}
          />

          <input
            type="text"
            placeholder="Search customers..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-11 pr-4 py-3 border rounded-xl outline-none focus:ring-2 focus:ring-indigo-500"
          />

        </div>
<div className="flex items-center gap-2">

  <Filter size={18} />

  <select
    value={statusFilter}
    onChange={(e) =>
      setStatusFilter(e.target.value)
    }
    className="border rounded-xl px-4 py-3"
  >
    <option>All</option>
    <option>Active</option>
    <option>Inactive</option>
    <option>Pending</option>
  </select>

</div>

      </div>

      {/* Customer Table */}

{/* Customer Table */}

<div className="bg-white rounded-2xl shadow-md overflow-hidden">

  <table className="w-full">

    <thead className="bg-gray-100">

      <tr>

        <th className="text-left p-4">Customer</th>
        <th className="text-left p-4">Company</th>
        <th className="text-left p-4">Plan</th>
        <th className="text-left p-4">Revenue</th>
        <th className="text-left p-4">Status</th>
        <th className="text-left p-4">Joined</th>
        <th className="text-center p-4">Actions</th>

      </tr>

    </thead>

    <tbody>

      {filteredCustomers.length === 0 ? (

        <tr>

          <td
            colSpan="7"
            className="text-center py-12 text-gray-500"
          >
            No customers found.
          </td>

        </tr>

      ) : (

        filteredCustomers.map((customer) => (

          <tr
            key={customer.id}
            className="border-t hover:bg-gray-50 transition"
          >

            <td className="p-4">

              <div>

                <h3 className="font-semibold">
                  {customer.name}
                </h3>

                <p className="text-sm text-gray-500">
                  {customer.email}
                </p>

              </div>

            </td>

            <td className="p-4">
              {customer.company}
            </td>

            <td className="p-4">

              <span className="px-3 py-1 rounded-full bg-indigo-100 text-indigo-700 text-sm">

                {customer.plan}

              </span>

            </td>

            <td className="p-4 font-semibold">
              {customer.revenue}
            </td>

            <td className="p-4">

              <span
                className={`px-3 py-1 rounded-full text-xs text-white ${
                  customer.status === "Active"
                    ? "bg-green-500"
                    : customer.status === "Inactive"
                    ? "bg-red-500"
                    : "bg-yellow-500"
                }`}
              >

                {customer.status}

              </span>

            </td>

            <td className="p-4">
              {customer.joined}
            </td>

            <td className="p-4">

              <div className="flex justify-center gap-2">

                <button
                  onClick={() => {
                    setEditingCustomer(customer);
                    setModelOpen(true);
                  }}
                  className="px-3 py-1 rounded-lg bg-blue-500 text-white hover:bg-blue-600"
                >
                  View
                </button>

                <button
                  onClick={() => handleEdit(customer)}
                  className="px-3 py-1 rounded-lg bg-green-500 text-white hover:bg-green-600"
                >
                  Edit
                </button>

               <button
  onClick={() => {
    if (window.confirm("Delete this customer?")) {
      handleDelete(customer.id);
    }
  }}
  className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-lg text-sm"
>
  Delete
</button>

              </div>

            </td>

          </tr>

        ))

      )}

    </tbody>

  </table>

</div>

            {/* Customer Insights */}

      <div className="grid lg:grid-cols-3 gap-6 mt-8">

        {/* Recent Signups */}

        <div className="bg-white rounded-2xl shadow-md p-6">

          <h2 className="text-xl font-bold mb-5">
            Recent Signups
          </h2>

          <div className="space-y-4">

            {[
              "Olivia Martinez",
              "James Anderson",
              "Emma Taylor",
              "William Clark",
            ].map((user) => (

              <div
                key={user}
                className="flex items-center justify-between p-3 rounded-xl hover:bg-gray-50"
              >

                <div>

                  <h3 className="font-medium">
                    {user}
                  </h3>

                  <p className="text-sm text-gray-500">
                    Joined Today
                  </p>

                </div>

                <span className="text-green-600 font-semibold">
                  New
                </span>

              </div>

            ))}

          </div>

        </div>

        {/* Subscription Plans */}

        <div className="bg-white rounded-2xl shadow-md p-6">

          <h2 className="text-xl font-bold mb-5">
            Subscription Plans
          </h2>

          <div className="space-y-5">

            {[
              { plan: "Enterprise", percent: 65 },
              { plan: "Business", percent: 48 },
              { plan: "Premium", percent: 35 },
              { plan: "Starter", percent: 22 },
            ].map((plan) => (

              <div key={plan.plan}>

                <div className="flex justify-between mb-2">

                  <span>{plan.plan}</span>

                  <span className="font-semibold">
                    {plan.percent}%
                  </span>

                </div>

                <div className="w-full bg-gray-200 rounded-full h-2">

                  <div
                    className="bg-indigo-600 h-2 rounded-full"
                    style={{
                      width: `${plan.percent}%`,
                    }}
                  />

                </div>

              </div>

            ))}

          </div>

        </div>

        {/* Customer Satisfaction */}

        <div className="bg-linear-to-br from-indigo-600 to-purple-600 rounded-2xl p-6 text-white shadow-lg">

          <h2 className="text-xl font-bold">
            Customer Satisfaction
          </h2>

          <h1 className="text-6xl font-bold mt-8">
            96%
          </h1>

          <p className="mt-3 text-indigo-100">
            Based on 4,328 customer reviews.
          </p>

          <button className="mt-8 bg-white text-indigo-600 px-5 py-3 rounded-xl font-semibold hover:scale-105 transition">

            View Reviews

          </button>

        </div>

      </div>

      {/* Pagination */}

      <div className="flex flex-col md:flex-row justify-between items-center mt-8">

        <p className="text-gray-500">
Showing {filteredCustomers.length} customer(s)
        </p>

<div className="flex gap-2 mt-4 md:mt-0">

  <button className="px-4 py-2 rounded-lg border hover:bg-gray-100">
    Previous
  </button>

  <button className="px-4 py-2 rounded-lg bg-indigo-600 text-white">
    1
  </button>

  <button className="px-4 py-2 rounded-lg border hover:bg-gray-100">
    Next
  </button>

</div>

      </div>

      {/* Footer */}

      <div className="mt-10 border-t pt-6 text-center text-gray-500">

        Customer Management Module • React + Tailwind CSS

      </div>

      <CustomerModel
  isOpen={modelOpen}
  onClose={() => {
    setModelOpen(false);
    setEditingCustomer(null);
  }}
  onSave={handleSaveCustomer}
  customer={editingCustomer}
/>

    </div>
  );
}


export default Customers;