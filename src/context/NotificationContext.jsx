import { createContext, useContext, useEffect, useState } from "react";

const NotificationContext = createContext();

export function NotificationProvider({ children }) {

  const [notifications, setNotifications] = useState([]);

  useEffect(() => {

    const saved = localStorage.getItem("notifications");

    if (saved) {
      setNotifications(JSON.parse(saved));
    }

  }, []);

  useEffect(() => {

    localStorage.setItem(
      "notifications",
      JSON.stringify(notifications)
    );

  }, [notifications]);

  const addNotification = (title, message) => {

    const newNotification = {

      id: Date.now(),

      title,

      message,

      time: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),

      read: false,

    };

    setNotifications((prev) => [
      newNotification,
      ...prev,
    ]);

  };

  const markAllRead = () => {

    setNotifications((prev) =>
      prev.map((item) => ({
        ...item,
        read: true,
      }))
    );

  };

  const clearNotifications = () => {

    setNotifications([]);

  };

  return (

    <NotificationContext.Provider
      value={{
        notifications,
        addNotification,
        markAllRead,
        clearNotifications,
      }}
    >

      {children}

    </NotificationContext.Provider>

  );

}

export const useNotification = () =>
  useContext(NotificationContext);