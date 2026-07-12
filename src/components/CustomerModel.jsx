import { useEffect, useState } from "react";
import { X } from "lucide-react";

const emptyCustomer = {
  name: "",
  email: "",
  company: "",
  plan: "Starter",
  status: "Active",
  revenue: "$0",
};

function CustomerModel({
  isOpen,
  onClose,
  onSave,
  customer,
}) {
  const [formData, setFormData] = useState(emptyCustomer);

  useEffect(() => {
    if (customer) {
      setFormData(customer);
    } else {
      setFormData(emptyCustomer);
    }
  }, [customer]);

  if (!isOpen) return null;

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

   if (
  !formData.name.trim() ||
  !formData.email.trim() ||
  !formData.company.trim()
) {
  alert("Please fill all required fields.");
  return;
}

   const success = onSave(formData);

if (success !== false) {
  onClose();
}
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">

      <div className="bg-white w-full max-w-lg rounded-2xl shadow-2xl p-8">

        <div className="flex justify-between items-center mb-6">

          <h2 className="text-2xl font-bold">

            {customer ? "Edit Customer" : "Add Customer"}

          </h2>

          <button onClick={onClose}>

            <X />

          </button>

        </div>

        <form
          onSubmit={handleSubmit}
          className="space-y-5"
        >

          <input
            name="name"
            placeholder="Full Name"
            value={formData.name}
            onChange={handleChange}
            className="w-full border rounded-xl p-3"
          />

          <input
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            className="w-full border rounded-xl p-3"
          />

          <input
            name="company"
            placeholder="Company"
            value={formData.company}
            onChange={handleChange}
            className="w-full border rounded-xl p-3"
          />

          <select
            name="plan"
            value={formData.plan}
            onChange={handleChange}
            className="w-full border rounded-xl p-3"
          >
            <option>Starter</option>
            <option>Premium</option>
            <option>Business</option>
            <option>Enterprise</option>
          </select>

          <select
            name="status"
            value={formData.status}
            onChange={handleChange}
            className="w-full border rounded-xl p-3"
          >
            <option>Active</option>
            <option>Inactive</option>
            <option>Pending</option>
          </select>

          <input
            name="revenue"
            placeholder="$0"
            value={formData.revenue}
            onChange={handleChange}
            className="w-full border rounded-xl p-3"
          />

          <div className="flex justify-end gap-3 pt-4">

            <button
              type="button"
              onClick={onClose}
              className="px-5 py-3 rounded-xl border"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="px-6 py-3 rounded-xl bg-indigo-600 text-white hover:bg-indigo-700"
            >
              Save Customer
            </button>

          </div>

        </form>

      </div>

    </div>
  );
}

export default CustomerModel;