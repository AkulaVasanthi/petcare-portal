import React, { useState, useEffect } from "react";
import { User, Language } from "../types";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  AreaChart,
  Area
} from "recharts";
import {
  ShieldAlert,
  Users,
  Stethoscope,
  ShoppingBag,
  TrendingUp,
  ClipboardList,
  CheckCircle,
  Truck,
  Package,
  Clock,
  Sparkles
} from "lucide-react";

interface Props {
  language: Language;
  user: User | null;
}

export const AdminDashboardView: React.FC<Props> = ({ language, user }) => {
  const [stats, setStats] = useState<any | null>(null);
  const [activeTab, setActiveTab] = useState<"orders" | "doctors" | "users">("orders");
  const [loading, setLoading] = useState(true);

  // Recharts Monthly Revenue data
  const mockRevenueData = [
    { name: "Jan", revenue: 45000, consults: 120 },
    { name: "Feb", revenue: 52000, consults: 145 },
    { name: "Mar", revenue: 61000, consults: 180 },
    { name: "Apr", revenue: 58000, consults: 160 },
    { name: "May", revenue: 67000, consults: 195 },
    { name: "Jun", revenue: 78000, consults: 230 }
  ];

  const fetchAdminStats = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/stats");
      const data = await res.json();
      setStats(data);
    } catch (err) {
      console.error("Admin stats fetch error, fallback:", err);
      // Fallback
      setStats({
        usersCount: 3,
        appointmentsCount: 2,
        ordersCount: 1,
        petsCount: 2,
        totalRevenue: 2998,
        users: [
          { email: "vasanthiakula2005@gmail.com", name: "Vasanthi Akula", phone: "+91 98765 43210", role: "user" },
          { email: "admin@petcare.com", name: "Dr. Admin Care", phone: "+91 99999 88888", role: "admin" }
        ],
        appointments: [
          { id: "apt-1", userEmail: "vasanthiakula2005@gmail.com", petName: "Luna", doctorName: "Dr. Ananya Sharma", date: "2026-06-25", time: "10:30 AM", status: "Scheduled" }
        ],
        orders: [
          { id: "ord-1", userEmail: "vasanthiakula2005@gmail.com", items: [{ name: "Premium Puppy Kibble", price: 1499, qty: 1 }], total: 1499, status: "Out for Delivery", date: "2026-06-23" }
        ]
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user && user.role === "admin") {
      fetchAdminStats();
    }
  }, [user]);

  if (!user || user.role !== "admin") {
    return (
      <div className="text-center py-24 max-w-md mx-auto space-y-6" id="unauthorized-admin-panel">
        <ShieldAlert className="w-16 h-16 text-slate-400 mx-auto animate-bounce" />
        <div className="space-y-2">
          <h2 className="text-xl font-bold font-display text-slate-900 dark:text-white">Admin Credentials Required</h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            You must be logged in as an administrator to preview veterinary queues, drug inventory, and revenue charts.
          </p>
        </div>
        <p className="text-xs text-slate-400">
          Try logging in with the pre-filled admin email: <strong>admin@petcare.com</strong> (password: <strong>adminpassword</strong>)
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-8 py-4" id="admin-dashboard-container">
      {/* Header */}
      <div className="border-b border-slate-100 dark:border-slate-800 pb-6 flex flex-col md:flex-row justify-between gap-4">
        <div className="space-y-1">
          <h2 className="text-2xl font-bold font-display text-slate-900 dark:text-white flex items-center space-x-2">
            <TrendingUp className="w-6 h-6 text-emerald-500" />
            <span>Admin Control Console</span>
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Real-time analytics logs, user databases, consultation schedules, and payment streams.
          </p>
        </div>

        <button onClick={fetchAdminStats} className="self-start md:self-auto py-1.5 px-3 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs rounded-xl flex items-center space-x-1">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Sync Database</span>
        </button>
      </div>

      {loading || !stats ? (
        <div className="text-center py-16 text-xs text-slate-500 font-medium">
          Retrieving veterinary admin analytics...
        </div>
      ) : (
        <div className="space-y-8" id="admin-dashboard-content">
          {/* Key Metrics cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6" id="admin-stats-grid">
            <div className="p-5 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl space-y-2">
              <Users className="w-5 h-5 text-blue-500" />
              <p className="text-[10px] text-slate-400 uppercase tracking-wider font-semibold">Total Users</p>
              <h3 className="text-2xl font-black font-display text-slate-950 dark:text-white">{stats.usersCount}</h3>
            </div>

            <div className="p-5 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl space-y-2">
              <Stethoscope className="w-5 h-5 text-emerald-500" />
              <p className="text-[10px] text-slate-400 uppercase tracking-wider font-semibold">Active Vet Bookings</p>
              <h3 className="text-2xl font-black font-display text-slate-950 dark:text-white">{stats.appointmentsCount}</h3>
            </div>

            <div className="p-5 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl space-y-2">
              <ShoppingBag className="w-5 h-5 text-amber-500" />
              <p className="text-[10px] text-slate-400 uppercase tracking-wider font-semibold">Active Orders</p>
              <h3 className="text-2xl font-black font-display text-slate-950 dark:text-white">{stats.ordersCount}</h3>
            </div>

            <div className="p-5 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl space-y-2">
              <TrendingUp className="w-5 h-5 text-purple-500" />
              <p className="text-[10px] text-slate-400 uppercase tracking-wider font-semibold">Total Revenue</p>
              <h3 className="text-2xl font-black font-display text-emerald-500">₹{stats.totalRevenue}</h3>
            </div>
          </div>

          {/* Recharts Analytics graphs */}
          <div className="grid md:grid-cols-2 gap-6" id="admin-charts-grid">
            {/* Revenue Area Chart */}
            <div className="p-5 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl space-y-4">
              <div>
                <h4 className="text-xs font-bold text-slate-900 dark:text-white">Revenue Performance Streams</h4>
                <p className="text-[10px] text-slate-400">Monthly gross marketplace & medical consultation proceeds.</p>
              </div>
              <div className="h-48 text-[10px]" id="revenue-chart">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={mockRevenueData} margin={{ top: 5, right: 10, left: -20, bottom: 5 }}>
                    <defs>
                      <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#00C896" stopOpacity={0.4} />
                        <stop offset="95%" stopColor="#00C896" stopOpacity={0.0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(156, 163, 175, 0.1)" />
                    <XAxis dataKey="name" stroke="#9ca3af" />
                    <YAxis stroke="#9ca3af" />
                    <Tooltip />
                    <Area type="monotone" dataKey="revenue" stroke="#00C896" fillOpacity={1} fill="url(#colorRevenue)" strokeWidth={2} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Bookings Bar Chart */}
            <div className="p-5 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl space-y-4">
              <div>
                <h4 className="text-xs font-bold text-slate-900 dark:text-white">Consultations completed</h4>
                <p className="text-[10px] text-slate-400">Total monthly online and offline bookings solved.</p>
              </div>
              <div className="h-48 text-[10px]" id="bookings-chart">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={mockRevenueData} margin={{ top: 5, right: 10, left: -20, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(156, 163, 175, 0.1)" />
                    <XAxis dataKey="name" stroke="#9ca3af" />
                    <YAxis stroke="#9ca3af" />
                    <Tooltip />
                    <Bar dataKey="consults" fill="#3b82f6" radius={[4, 4, 0, 0]} barSize={24} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* Database Tab controllers */}
          <div className="space-y-4">
            <div className="flex bg-slate-100 dark:bg-slate-800 p-1 rounded-xl text-xs font-bold self-start w-max" id="admin-subtabs">
              <button
                onClick={() => setActiveTab("orders")}
                className={`px-4 py-2 rounded-lg transition-all ${
                  activeTab === "orders" ? "bg-white dark:bg-slate-900 text-slate-950 dark:text-white" : "text-slate-500"
                }`}
              >
                Orders Queue
              </button>
              <button
                onClick={() => setActiveTab("doctors")}
                className={`px-4 py-2 rounded-lg transition-all ${
                  activeTab === "doctors" ? "bg-white dark:bg-slate-900 text-slate-950 dark:text-white" : "text-slate-500"
                }`}
              >
                Doctor Roster
              </button>
              <button
                onClick={() => setActiveTab("users")}
                className={`px-4 py-2 rounded-lg transition-all ${
                  activeTab === "users" ? "bg-white dark:bg-slate-900 text-slate-950 dark:text-white" : "text-slate-500"
                }`}
              >
                User Database
              </button>
            </div>

            {/* TAB CONTENT: Orders queue */}
            {activeTab === "orders" && (
              <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl overflow-hidden shadow-xs" id="admin-orders-tab">
                <div className="p-4 border-b font-bold text-xs text-slate-900 dark:text-white">Active Order Dispatch List</div>
                <div className="divide-y text-xs" id="dispatch-orders-list">
                  {stats.orders.length === 0 ? (
                    <div className="p-8 text-center text-slate-400">No recent orders registered in session.</div>
                  ) : (
                    stats.orders.map((o: any, idx: number) => (
                      <div key={idx} className="p-4 flex flex-col sm:flex-row justify-between sm:items-center gap-3">
                        <div className="space-y-1">
                          <div className="flex items-center space-x-2">
                            <span className="font-bold">{o.id}</span>
                            <span className="text-[10px] text-slate-400">({o.date})</span>
                          </div>
                          <p className="text-slate-500 font-medium">{o.userEmail}</p>
                          <p className="text-slate-400">Items: {o.items.map((i: any) => `${i.name} (x${i.qty})`).join(", ")}</p>
                        </div>

                        <div className="flex items-center space-x-4">
                          <strong className="text-slate-900 dark:text-white">₹{o.total}</strong>
                          <span className="bg-amber-500/10 text-amber-600 dark:text-amber-400 px-2.5 py-1 rounded-full font-bold uppercase text-[9px] flex items-center space-x-1">
                            <Truck className="w-3 h-3 mr-0.5" />
                            <span>{o.status}</span>
                          </span>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}

            {/* TAB CONTENT: Doctor list */}
            {activeTab === "doctors" && (
              <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl overflow-hidden shadow-xs animate-fade-in" id="admin-doctors-tab">
                <div className="p-4 border-b font-bold text-xs text-slate-900 dark:text-white">Authorized Medical Professionals</div>
                <div className="divide-y text-xs" id="doctors-status-list">
                  {[
                    { name: "Dr. Ananya Sharma", specialty: "Surgeon & Orthopedics", rating: "4.9", experience: "12 Years", status: "Available" },
                    { name: "Dr. Vikram Malhotra", specialty: "Dermatologist & Allergies", rating: "4.8", experience: "9 Years", status: "Available" },
                    { name: "Dr. Sarah D'Souza", specialty: "Feline Behavior Specialist", rating: "4.9", experience: "14 Years", status: "Available" },
                    { name: "Dr. Rajesh Verma", specialty: "Avian Nutritionist", rating: "4.7", experience: "8 Years", status: "Busy" }
                  ].map((doc, idx) => (
                    <div key={idx} className="p-4 flex items-center justify-between">
                      <div className="space-y-0.5">
                        <h4 className="font-bold text-slate-900 dark:text-white">{doc.name}</h4>
                        <p className="text-slate-500 font-medium">{doc.specialty} • Experience: {doc.experience}</p>
                      </div>
                      <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                        doc.status === "Available" ? "bg-emerald-500/10 text-emerald-600" : "bg-amber-500/10 text-amber-600"
                      }`}>
                        {doc.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* TAB CONTENT: Users List */}
            {activeTab === "users" && (
              <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl overflow-hidden shadow-xs animate-fade-in" id="admin-users-tab">
                <div className="p-4 border-b font-bold text-xs text-slate-900 dark:text-white">Registered User Database</div>
                <div className="divide-y text-xs" id="users-records-list">
                  {stats.users.map((u: any, idx: number) => (
                    <div key={idx} className="p-4 flex items-center justify-between">
                      <div>
                        <h4 className="font-bold text-slate-900 dark:text-white">{u.name}</h4>
                        <p className="text-slate-500 font-medium">{u.email}</p>
                      </div>
                      <span className="text-[10px] bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 py-1 px-3 rounded-full font-bold uppercase tracking-wider">
                        {u.role}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

          </div>
        </div>
      )}
    </div>
  );
};
