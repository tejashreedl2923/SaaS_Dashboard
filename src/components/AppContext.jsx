import { createContext, useContext, useEffect, useState } from "react";

const AppContext = createContext();

const defaultCustomers = [
  {
    id: 1,
    name: "John Smith",
    email: "john@example.com",
    company: "Google",
    plan: "Enterprise",
    status: "Active",
    revenue: "$12,400",
    joined: "12 Jan 2026",
  },
  {
    id: 2,
    name: "Emily Johnson",
    email: "emily@example.com",
    company: "Microsoft",
    plan: "Business",
    status: "Active",
    revenue: "$8,200",
    joined: "18 Feb 2026",
  },
  {
    id: 3,
    name: "David Brown",
    email: "david@example.com",
    company: "Amazon",
    plan: "Premium",
    status: "Inactive",
    revenue: "$5,900",
    joined: "27 Mar 2026",
  },
];

export function AppProvider({ children }) {

  const [customers, setCustomers] = useState(() => {

    const saved = localStorage.getItem("customers");

    return saved
      ? JSON.parse(saved)
      : defaultCustomers;

  });

  useEffect(() => {

    localStorage.setItem(
      "customers",
      JSON.stringify(customers)
    );

  }, [customers]);

  return (

    <AppContext.Provider
      value={{
        customers,
        setCustomers,
      }}
    >

      {children}

    </AppContext.Provider>

  );

}

export function useApp() {

  return useContext(AppContext);

}