import { useEffect, useState } from "react";
import {
  User,
  Mail,
  Building2,
  Globe,
  Lock,
  Save,
  RotateCcw,
  ShieldCheck,
} from "lucide-react";
import { useNotification } from "../context/NotificationContext";
function Settings() {

  const defaultProfile = {
    name: "",
    email: "",
    role: "",
    company: "",
    country: "",
  };

  const [profile, setProfile] = useState(defaultProfile);

  const [passwords, setPasswords] = useState({
    current: "",
    newPassword: "",
    confirmPassword: "",
  });

  const { addNotification } = useNotification();

  useEffect(() => {

    const saved = localStorage.getItem("settings");

    if(saved){

      setProfile(JSON.parse(saved));

    }

  }, []);

  const handleChange = (e)=>{

    setProfile({

      ...profile,

      [e.target.name]:e.target.value,

    });

  };

const saveProfile = () => {

  localStorage.setItem(
    "settings",
    JSON.stringify(profile)
  );

  addNotification(
    "Profile Updated",
    `${profile.name || "User"} updated their profile successfully.`
  );

  alert("Profile updated successfully.");

};

  const resetProfile = ()=>{

    setProfile(defaultProfile);

    setPasswords({

      current:"",
      newPassword:"",
      confirmPassword:"",

    });

    localStorage.removeItem("settings");

  };

  const changePassword = ()=>{

    if(passwords.newPassword!==passwords.confirmPassword){

      alert("Passwords do not match.");

      return;

    }

    alert("Password changed successfully.");

    setPasswords({

      current:"",
      newPassword:"",
      confirmPassword:"",

    });

  };

  const initials = profile.name
    ? profile.name
        .split(" ")
        .map(word=>word[0])
        .join("")
        .toUpperCase()
    : "U";

  return (

<div className="space-y-8">

{/* Header */}

<div className="flex items-center justify-between">

<div>

<h1 className="text-4xl font-bold text-white">

Settings

</h1>

<p className="text-slate-400 mt-2">

Manage your profile and account settings.

</p>

</div>

<div className="flex gap-3">

<button

onClick={resetProfile}

className="flex items-center gap-2 bg-white px-5 py-3 rounded-xl hover:bg-gray-100 transition"

>

<RotateCcw size={18}/>

Reset

</button>

<button

onClick={saveProfile}

className="flex items-center gap-2 bg-indigo-600 text-white px-5 py-3 rounded-xl hover:bg-indigo-700 transition"

>

<Save size={18}/>

Save Changes

</button>

</div>

</div>

{/* Profile Card */}

<div className="bg-white rounded-3xl shadow-lg p-8">

<div className="flex items-center gap-6">

<div className="w-24 h-24 rounded-full bg-linear-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white text-3xl font-bold">

{initials}

</div>

<div>

<h2 className="text-3xl font-bold">

{profile.name || "Your Name"}

</h2>

<p className="text-gray-500 mt-2">

{profile.role || "Role"}

</p>

<p className="text-indigo-600 mt-1">

{profile.company || "Company"}

</p>

</div>

</div>

</div>

{/* Personal Information */}

<div className="bg-white rounded-3xl shadow-lg p-8">

  <h2 className="text-2xl font-bold mb-8">

    Personal Information

  </h2>

  <div className="grid md:grid-cols-2 gap-6">

    {/* Name */}

    <div>

      <label className="flex items-center gap-2 text-gray-600 mb-2">

        <User size={18} />

        Full Name

      </label>

      <input
        type="text"
        name="name"
        value={profile.name}
        onChange={handleChange}
        placeholder="Enter your full name"
        className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
      />

    </div>

    {/* Email */}

    <div>

      <label className="flex items-center gap-2 text-gray-600 mb-2">

        <Mail size={18} />

        Email Address

      </label>

      <input
        type="email"
        name="email"
        value={profile.email}
        onChange={handleChange}
        placeholder="Enter your email"
        className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
      />

    </div>

    {/* Role */}

    <div>

      <label className="flex items-center gap-2 text-gray-600 mb-2">

        <ShieldCheck size={18} />

        Role

      </label>

      <input
        type="text"
        name="role"
        value={profile.role}
        onChange={handleChange}
        placeholder="Frontend Developer"
        className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
      />

    </div>

    {/* Company */}

    <div>

      <label className="flex items-center gap-2 text-gray-600 mb-2">

        <Building2 size={18} />

        Company

      </label>

      <input
        type="text"
        name="company"
        value={profile.company}
        onChange={handleChange}
        placeholder="Company name"
        className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
      />

    </div>

    {/* Country */}

    <div className="md:col-span-2">

      <label className="flex items-center gap-2 text-gray-600 mb-2">

        <Globe size={18} />

        Country

      </label>

      <input
        type="text"
        name="country"
        value={profile.country}
        onChange={handleChange}
        placeholder="India"
        className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
      />

    </div>

  </div>

</div>

{/* Security */}

<div className="bg-white rounded-3xl shadow-lg p-8">

  <h2 className="text-2xl font-bold mb-8">

    Change Password

  </h2>

  <div className="grid md:grid-cols-3 gap-6">

    <input
      type="password"
      placeholder="Current Password"
      value={passwords.current}
      onChange={(e)=>
        setPasswords({
          ...passwords,
          current:e.target.value,
        })
      }
      className="border border-gray-300 rounded-xl px-4 py-3 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
    />

    <input
      type="password"
      placeholder="New Password"
      value={passwords.newPassword}
      onChange={(e)=>
        setPasswords({
          ...passwords,
          newPassword:e.target.value,
        })
      }
      className="border border-gray-300 rounded-xl px-4 py-3 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
    />

    <input
      type="password"
      placeholder="Confirm Password"
      value={passwords.confirmPassword}
      onChange={(e)=>
        setPasswords({
          ...passwords,
          confirmPassword:e.target.value,
        })
      }
      className="border border-gray-300 rounded-xl px-4 py-3 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
    />

  </div>

  <button
    onClick={changePassword}
    className="mt-8 bg-indigo-600 text-white px-6 py-3 rounded-xl hover:bg-indigo-700 transition"
  >

    Change Password

  </button>

</div>

{/* Account Overview */}

<div className="grid md:grid-cols-3 gap-6">

  <div className="bg-white rounded-3xl shadow-lg p-6">

    <h3 className="text-gray-500 text-sm">
      Account Status
    </h3>

    <h2 className="text-3xl font-bold text-green-600 mt-3">
      Active
    </h2>

    <p className="text-gray-500 mt-2">
      Your account is active and ready to use.
    </p>

  </div>

  <div className="bg-white rounded-3xl shadow-lg p-6">

    <h3 className="text-gray-500 text-sm">
      Member Since
    </h3>

    <h2 className="text-3xl font-bold mt-3">
      2026
    </h2>

    <p className="text-gray-500 mt-2">
      Welcome to NexDash.
    </p>

  </div>

<div className="bg-white rounded-3xl shadow-lg p-6">

  <h3 className="text-gray-500 text-sm">
    Profile Completion
  </h3>

  {(() => {

    const fields = [
      profile.name,
      profile.email,
      profile.role,
      profile.company,
      profile.country,
    ];

    const completed = fields.filter(
      (field) => field.trim() !== ""
    ).length;

    const percentage = Math.round(
      (completed / fields.length) * 100
    );

    return (
      <>

        <h2 className="text-3xl font-bold text-indigo-600 mt-3">

          {percentage}%

        </h2>

        <div className="w-full bg-gray-200 rounded-full h-2 mt-4">

          <div
            className="bg-indigo-600 h-2 rounded-full transition-all duration-700"
            style={{
              width: `${percentage}%`,
            }}
          />

        </div>

        <p className="text-gray-500 text-sm mt-3">

          {completed} of {fields.length} profile fields completed.

        </p>

      </>
    );

  })()}

</div>

</div>

{/* Footer */}

<div className="text-center text-slate-500 pt-4 border-t border-slate-700">

  NexDash • Business Analytics Dashboard

</div>

</div>

);

}

export default Settings;