import { useEffect, useState } from "react";
import axios from "axios";
import {
  Camera,
  User,
  Mail,
  Phone,
  MapPin,
  Calendar,
  Briefcase,
  BadgeCheck,
  Wallet,
  Target,
  Shield,
  Edit3,
  Save,
  Crown,
  TrendingUp,
  PiggyBank,
  Award,
} from "lucide-react";

const Profile = () => {
  // LocalStorage se login user ka naam aur token nikaal rahe hain
  const currentUserName = localStorage.getItem("name") || "Guest User";
  const currentUserEmail = localStorage.getItem("email") || "user@example.com";
  const token = localStorage.getItem("token");

  // Har user ke liye ek UNIQUE KEY taaki sabka data alag rahe
  const userStorageKey = `userProfile_${currentUserName}`;

  const [saving, setSaving] = useState(false);
  const [imagePreview, setImagePreview] = useState("");

  const [profile, setProfile] = useState({
    name: currentUserName,
    email: currentUserEmail,
    phone: "",
    city: "",
    country: "",
    profession: "",
    dob: "",
    monthlyIncome: "",
    monthlyExpense: "",
    financialGoal: "",
    bio: "",
    profileImage: "",
  });

  const user = localStorage.getItem("user")

  // ===============================
  // 1. LOAD USER's OWN PROFILE (No Fetch API)
  // ===============================
  useEffect(() => {
    // Check karte hain ki kya is user ne pehle koi detail save ki thi?
    const savedProfile = localStorage.getItem(userStorageKey);

    if (savedProfile) {
      const parsedData = JSON.parse(savedProfile);
      setProfile(parsedData);
      if (parsedData.profileImage) {
        setImagePreview(parsedData.profileImage);
      }
    } else {
      // Agar naya user hai toh default details set karo
      setProfile((prev) => ({
        ...prev,
        name: currentUserName,
        email: currentUserEmail,
      }));
    }
  }, [userStorageKey, currentUserName, currentUserEmail]);

  // ===============================
  // INPUT CHANGE
  // ===============================
  const handleChange = (e) => {
    setProfile({
      ...profile,
      [e.target.name]: e.target.value,
    });
  };

  // ===============================
  // IMAGE PREVIEW
  // ===============================
  const handleImage = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    // Image ko base64 URL me convert kar rahe hain taaki local me save ho sake
    const imageUrl = URL.createObjectURL(file);
    setImagePreview(imageUrl);

    setProfile({
      ...profile,
      profileImage: imageUrl,
    });
  };

  // ===============================
  // SAVE PROFILE (Local + Optional Backend)
  // ===============================
  const saveProfile = async () => {
    try {
      setSaving(true);

      // 1. User ka data LocalStorage me save karo (Taaki turant kaam kare)
      localStorage.setItem(userStorageKey, JSON.stringify(profile));

      // 2. Agar Backend me bhi bhejna hai (Optional)
      if (token) {
        const formData = new FormData();
        Object.keys(profile).forEach((key) => {
          formData.append(key, profile[key]);
        });

        await axios.put("http://localhost:5000/api/profile", formData, {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "multipart/form-data",
          },
        });
      }

      alert("Profile Saved Successfully!");
    } catch (err) {
      console.log("Backend save error:", err);
      alert("Saved locally! (Backend not reachable)");
    } finally {
      setSaving(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("email");
    localStorage.removeItem("name");

    localStorage.removeItem("user", JSON.stringify(user));
  
    navigate("/login")
  }
  const handleLogin =()=>{

    navigate("/login")
  }

  // Calculations
  const income = Number(profile.monthlyIncome) || 0;
  const expense = Number(profile.monthlyExpense) || 0;
  const savings = income - expense;

  return (
    <main className="min-h-screen bg-slate-100 dark:bg-slate-950 p-6">
      {/* HEADER */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-5">
        <div>
          <h1 className="text-4xl font-black text-slate-800 dark:text-white">
            My Profile
          </h1>
          <p className="mt-2 text-slate-500">
            Manage your personal information and financial profile.
          </p>
        </div>
        
<div className=" ">
                {user ? (
                  <>
                    

                    <div
                      onClick={handleLogout}
                      className="flex items-center gap-3 rounded-2xl px-7 py-3 shadow-xl hover:scale-105 duration-300 bg-red-500 text-white font-bold"
                    >
                      Logout
                    </div>
                  </>
                ) : (
                  <div

                    onClick={handleLogin}
                    className="flex items-center gap-3 rounded-2xl px-7 py-3  font-bold shadow-xl  duration-300 bg-linear-to-r from-cyan-500 to-purple-600 text-white  hover:scale-105 transition"
                  >
                    Login
                  </div>
                )}

              </div>

        <button
          onClick={saveProfile}
          disabled={saving}
          className="flex items-center gap-3 rounded-2xl bg-linear-to-r from-indigo-600 to-cyan-500 px-7 py-3 text-white font-bold shadow-xl hover:scale-105 duration-300 cursor-pointer"
        >
          <Save size={20} />
          {saving ? "Saving..." : "Save Profile"}
        </button>
      </div>

      {/* PROFILE CARD */}
      <div className="mt-10 grid lg:grid-cols-3 gap-8">
        <div className="rounded-3xl bg-white dark:bg-slate-900 shadow-xl overflow-hidden">
          {/* TOP */}
          <div className="h-36 bg-linear-to-r from-indigo-600 via-blue-500 to-cyan-400"></div>

          <div className="relative px-8 pb-8">
            {/* IMAGE */}
            <div className="-mt-16 flex justify-center">
              <div className="relative">
                {imagePreview ? (
                  <img
                    src={imagePreview}
                    alt="Profile"
                    className="h-32 w-32 rounded-full border-4 border-white object-cover shadow-xl bg-white"
                  />
                ) : (
                  <div className="w-32 h-32 rounded-full border-4 border-white bg-slate-200 dark:bg-slate-800 flex items-center justify-center text-5xl font-black text-gray-900 dark:text-blue-400 shadow-xl">
                    {profile.name?.charAt(0)?.toUpperCase() || "U"}
                  </div>
                )}

                <label className="absolute bottom-1 right-1 cursor-pointer rounded-full bg-indigo-600 p-2 text-white shadow-lg hover:bg-indigo-700">
                  <Camera size={18} />
                  <input
                    type="file"
                    accept="image/*"
                    hidden
                    onChange={handleImage}
                  />
                </label>
              </div>
            </div>

            <div className="mt-5 text-center">
              <h2 className="text-3xl font-black dark:text-white">
                {profile.name || "Your Name"}
              </h2>
              <p className="mt-2 text-slate-500">
                {profile.profession || "Profession Not Set"}
              </p>

              <div className="mt-5 inline-flex items-center gap-2 rounded-full bg-yellow-100 px-5 py-2 text-yellow-700 font-bold text-sm">
                <Crown size={18} />
                Premium Member
              </div>
            </div>

            {/* QUICK STATS */}
            <div className="mt-8 grid grid-cols-3 gap-4">
              <div className="rounded-2xl bg-slate-100 dark:bg-slate-800 p-4 text-center">
                <TrendingUp className="mx-auto text-green-600" />
                <h3 className="mt-2 text-lg font-black dark:text-white">
                  ₹{income.toLocaleString()}
                </h3>
                <p className="text-xs text-slate-500">Income</p>
              </div>

              <div className="rounded-2xl bg-slate-100 dark:bg-slate-800 p-4 text-center">
                <Wallet className="mx-auto text-red-500" />
                <h3 className="mt-2 text-lg font-black dark:text-white">
                  ₹{expense.toLocaleString()}
                </h3>
                <p className="text-xs text-slate-500">Expense</p>
              </div>

              <div className="rounded-2xl bg-slate-100 dark:bg-slate-800 p-4 text-center">
                <PiggyBank className="mx-auto text-indigo-600" />
                <h3 className="mt-2 text-lg font-black dark:text-white">
                  ₹{savings.toLocaleString()}
                </h3>
                <p className="text-xs text-slate-500">Savings</p>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="lg:col-span-2 space-y-8">
          {/* PERSONAL INFORMATION */}
          <div className="rounded-3xl bg-white dark:bg-slate-900 p-8 shadow-xl">
            <div className="flex items-center gap-3">
              <Edit3 className="text-indigo-600" />
              <h2 className="text-2xl font-black dark:text-white">
                Personal Information
              </h2>
            </div>

            <div className="mt-8 grid gap-6 md:grid-cols-2">
              {/* Name */}
              <div>
                <label className="mb-2 flex items-center gap-2 font-semibold dark:text-white">
                  <User size={18} /> Full Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={profile.name || ""}
                  onChange={handleChange}
                  placeholder="Enter your name"
                  className="w-full rounded-2xl border px-5 py-3 outline-none dark:bg-slate-800 dark:text-white dark:border-slate-700 focus:border-indigo-500"
                />
              </div>

              {/* Email */}
              <div>
                <label className="mb-2 flex items-center gap-2 font-semibold dark:text-white">
                  <Mail size={18} /> Email
                </label>
                <input
                  type="email"
                  value={profile.email || ""}
                  disabled
                  className="w-full rounded-2xl border bg-slate-100 px-5 py-3 dark:bg-slate-800 dark:text-slate-400 dark:border-slate-700 cursor-not-allowed"
                />
              </div>

              {/* Phone */}
              <div>
                <label className="mb-2 flex items-center gap-2 font-semibold dark:text-white">
                  <Phone size={18} /> Phone
                </label>
                <input
                  type="text"
                  name="phone"
                  value={profile.phone || ""}
                  onChange={handleChange}
                  placeholder="+91 XXXXX XXXXX"
                  className="w-full rounded-2xl border px-5 py-3 outline-none dark:bg-slate-800 dark:text-white dark:border-slate-700 focus:border-indigo-500"
                />
              </div>

              {/* DOB */}
              <div>
                <label className="mb-2 flex items-center gap-2 font-semibold dark:text-white">
                  <Calendar size={18} /> Date Of Birth
                </label>
                <input
                  type="date"
                  name="dob"
                  value={profile.dob || ""}
                  onChange={handleChange}
                  className="w-full rounded-2xl border px-5 py-3 outline-none dark:bg-slate-800 dark:text-white dark:border-slate-700 focus:border-indigo-500"
                />
              </div>

              {/* Profession */}
              <div>
                <label className="mb-2 flex items-center gap-2 font-semibold dark:text-white">
                  <Briefcase size={18} /> Profession
                </label>
                <input
                  type="text"
                  name="profession"
                  value={profile.profession || ""}
                  onChange={handleChange}
                  placeholder="Software Developer"
                  className="w-full rounded-2xl border px-5 py-3 outline-none dark:bg-slate-800 dark:text-white dark:border-slate-700 focus:border-indigo-500"
                />
              </div>

              {/* City */}
              <div>
                <label className="mb-2 flex items-center gap-2 font-semibold dark:text-white">
                  <MapPin size={18} /> City
                </label>
                <input
                  type="text"
                  name="city"
                  value={profile.city || ""}
                  onChange={handleChange}
                  placeholder="Lucknow"
                  className="w-full rounded-2xl border px-5 py-3 outline-none dark:bg-slate-800 dark:text-white dark:border-slate-700 focus:border-indigo-500"
                />
              </div>

              {/* Country */}
              <div>
                <label className="mb-2 flex items-center gap-2 font-semibold dark:text-white">
                  <MapPin size={18} /> Country
                </label>
                <input
                  type="text"
                  name="country"
                  value={profile.country || ""}
                  onChange={handleChange}
                  placeholder="India"
                  className="w-full rounded-2xl border px-5 py-3 outline-none dark:bg-slate-800 dark:text-white dark:border-slate-700 focus:border-indigo-500"
                />
              </div>
            </div>
          </div>

          {/* FINANCIAL INFORMATION */}
          <div className="rounded-3xl bg-white dark:bg-slate-900 p-8 shadow-xl">
            <div className="flex items-center gap-3">
              <Wallet className="text-green-600" />
              <h2 className="text-2xl font-black dark:text-white">
                Financial Information
              </h2>
            </div>

            <div className="mt-8 grid gap-6 md:grid-cols-2">
              <div>
                <label className="mb-2 font-semibold flex items-center gap-2 dark:text-white">
                  <TrendingUp size={18} /> Monthly Income
                </label>
                <input
                  type="number"
                  name="monthlyIncome"
                  value={profile.monthlyIncome || ""}
                  onChange={handleChange}
                  placeholder="50000"
                  className="w-full rounded-2xl border px-5 py-3 outline-none dark:bg-slate-800 dark:text-white dark:border-slate-700 focus:border-green-500"
                />
              </div>

              <div>
                <label className="mb-2 font-semibold flex items-center gap-2 dark:text-white">
                  <Wallet size={18} /> Monthly Expense
                </label>
                <input
                  type="number"
                  name="monthlyExpense"
                  value={profile.monthlyExpense || ""}
                  onChange={handleChange}
                  placeholder="20000"
                  className="w-full rounded-2xl border px-5 py-3 outline-none dark:bg-slate-800 dark:text-white dark:border-slate-700 focus:border-red-500"
                />
              </div>

              <div className="md:col-span-2">
                <label className="mb-2 font-semibold flex items-center gap-2 dark:text-white">
                  <Target size={18} /> Financial Goal
                </label>
                <input
                  type="text"
                  name="financialGoal"
                  value={profile.financialGoal || ""}
                  onChange={handleChange}
                  placeholder="Buy New Car / Save ₹10,00,000"
                  className="w-full rounded-2xl border px-5 py-3 outline-none dark:bg-slate-800 dark:text-white dark:border-slate-700 focus:border-indigo-500"
                />
              </div>
            </div>
          </div>

          {/* BIO */}
          <div className="rounded-3xl bg-white dark:bg-slate-900 p-8 shadow-xl">
            <div className="flex items-center gap-3">
              <Edit3 className="text-indigo-600" />
              <h2 className="text-2xl font-black dark:text-white">About Me</h2>
            </div>

            <textarea
              rows={4}
              name="bio"
              value={profile.bio || ""}
              onChange={handleChange}
              placeholder="Write something about yourself..."
              className="mt-6 w-full rounded-2xl border px-5 py-4 outline-none resize-none dark:bg-slate-800 dark:text-white dark:border-slate-700 focus:border-indigo-500"
            />
          </div>

          {/* ACCOUNT STATUS */}
          <div className="grid gap-6 md:grid-cols-3">
            <div className="rounded-3xl bg-linear-to-r from-indigo-600 to-blue-500 p-7 text-white shadow-xl">
              <BadgeCheck size={42} />
              <h3 className="mt-5 text-2xl font-black">Verified</h3>
              <p className="mt-2 opacity-90 text-sm">
                Your account is verified successfully.
              </p>
            </div>

            <div className="rounded-3xl bg-linear-to-r from-green-500 to-emerald-600 p-7 text-white shadow-xl">
              <Award size={42} />
              <h3 className="mt-5 text-2xl font-black">Premium</h3>
              <p className="mt-2 opacity-90 text-sm">
                Enjoy premium financial insights.
              </p>
            </div>

            <div className="rounded-3xl bg-linear-to-r from-orange-500 to-red-500 p-7 text-white shadow-xl">
              <Shield size={42} />
              <h3 className="mt-5 text-2xl font-black">Secure</h3>
              <p className="mt-2 opacity-90 text-sm">
                Two layer protected account.
              </p>
            </div>
          </div>

          {/* ACHIEVEMENTS */}
          <div className="rounded-3xl bg-white dark:bg-slate-900 p-8 shadow-xl">
            <h2 className="text-2xl font-black dark:text-white">
              Achievements
            </h2>

            <div className="mt-8 grid gap-5 md:grid-cols-3">
              <div className="rounded-2xl bg-slate-100 dark:bg-slate-800 p-6 text-center">
                <TrendingUp size={40} className="mx-auto text-green-500" />
                <h3 className="mt-4 text-2xl font-black dark:text-white">
                  ₹{savings.toLocaleString()}
                </h3>
                <p className="text-slate-500 mt-2 text-sm">Monthly Saving</p>
              </div>

              <div className="rounded-2xl bg-slate-100 dark:bg-slate-800 p-6 text-center">
                <Target size={40} className="mx-auto text-indigo-600" />
                <h3 className="mt-4 text-xl font-black dark:text-white truncate">
                  {profile.financialGoal || "Not Set"}
                </h3>
                <p className="mt-2 text-slate-500 text-sm">Current Goal</p>
              </div>

              <div className="rounded-2xl bg-slate-100 dark:bg-slate-800 p-6 text-center">
                <Wallet size={40} className="mx-auto text-orange-500" />
                <h3 className="mt-4 text-xl font-black dark:text-white">
                  ₹{savings.toLocaleString()}
                </h3>
                <p className="mt-2 text-slate-500 text-sm">Net Balance</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default Profile;




