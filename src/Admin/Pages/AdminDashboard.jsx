
import { useState } from "react";
import { useNavigate } from "react-router-dom";

import DestinationManagement from "./DestinationManagement";
import HotelManagement from "./HotelManagement";
import RestaurantManagement from "./RestaurantManagement";
import EmergencyManagement from "./EmergencyManagement";

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [activePage, setActivePage] = useState("Dashboard");

  const menuItems = [
    { name: "Dashboard", icon: "▦" },
    { name: "Destinations", icon: "📍" },
    { name: "Hotels & Stays", icon: "🏨" },
    { name: "Restaurants", icon: "🍽️" },
    { name: "Emergency Services", icon: "🚑" },
    { name: "Reviews", icon: "⭐" },
    { name: "Users", icon: "👥" },
  ];

  const stats = [
    {
      title: "Total Visitors",
      value: "12,480",
      change: "+12.5%",
      icon: "👥",
    },
    {
      title: "Registered Users",
      value: "1,240",
      change: "+8.2%",
      icon: "🧑‍💻",
    },
    {
      title: "Destinations",
      value: "48",
      change: "+4 new",
      icon: "📍",
    },
    {
      title: "Total Reviews",
      value: "856",
      change: "+18.4%",
      icon: "⭐",
    },
  ];

  const weeklyVisitors = [
    { day: "Mon", value: 45 },
    { day: "Tue", value: 65 },
    { day: "Wed", value: 52 },
    { day: "Thu", value: 78 },
    { day: "Fri", value: 60 },
    { day: "Sat", value: 92 },
    { day: "Sun", value: 72 },
  ];

  const recentActivities = [
    {
      icon: "👤",
      title: "New user registered",
      detail: "A new visitor created an account",
      time: "10 minutes ago",
    },
    {
      icon: "⭐",
      title: "New review received",
      detail: "A visitor submitted a destination review",
      time: "35 minutes ago",
    },
    {
      icon: "📍",
      title: "Destination information updated",
      detail: "Destination details were modified",
      time: "2 hours ago",
    },
    {
      icon: "🏨",
      title: "Accommodation listing added",
      detail: "A new accommodation was listed",
      time: "Yesterday",
    },
  ];

  const popularDestinations = [
    { name: "Ganpatipule", visitors: "3,240", percentage: 90 },
    { name: "Ratnadurg Fort", visitors: "2,850", percentage: 78 },
    { name: "Aare-Ware Beach", visitors: "2,420", percentage: 68 },
    { name: "Jaigad Fort", visitors: "1,960", percentage: 54 },
  ];

  const handleLogout = () => {
    navigate("/admin/login");
  };

  const styles = {
    layout: {
      display: "flex",
      minHeight: "100vh",
      background: "#f4f7f8",
      color: "#17313b",
      fontFamily: "Arial, sans-serif",
    },
    sidebar: {
      width: "250px",
      minWidth: "250px",
      background: "#ffffff",
      borderRight: "1px solid #e7eeee",
      display: "flex",
      flexDirection: "column",
      justifyContent: "space-between",
      minHeight: "100vh",
      boxSizing: "border-box",
    },
    brand: {
      padding: "25px 20px",
      borderBottom: "1px solid #edf1f1",
    },
    brandTitle: {
      fontSize: "19px",
      fontWeight: "700",
      color: "#087f8c",
      margin: 0,
    },
    brandSubtitle: {
      fontSize: "12px",
      color: "#82969e",
      marginTop: "6px",
    },
    menu: {
      padding: "18px 12px",
      flex: 1,
    },
    menuButton: {
      display: "flex",
      alignItems: "center",
      gap: "13px",
      width: "100%",
      padding: "14px 13px",
      border: "none",
      borderRadius: "9px",
      background: "transparent",
      color: "#647b84",
      fontSize: "14px",
      textAlign: "left",
      cursor: "pointer",
      marginBottom: "5px",
    },
    activeMenu: {
      background: "#e8f5f4",
      color: "#078895",
      fontWeight: "700",
    },
    profile: {
      padding: "18px",
      borderTop: "1px solid #edf1f1",
    },
    profileRow: {
      display: "flex",
      alignItems: "center",
      gap: "11px",
    },
    avatar: {
      width: "40px",
      height: "40px",
      borderRadius: "50%",
      background: "#dff1ef",
      color: "#078895",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontWeight: "700",
    },
    main: {
      flex: 1,
      minWidth: 0,
      padding: "27px",
      boxSizing: "border-box",
    },
    topbar: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      gap: "15px",
      marginBottom: "25px",
      flexWrap: "wrap",
    },
    pageTitle: {
      fontSize: "25px",
      fontWeight: "700",
      margin: 0,
    },
    subtitle: {
      fontSize: "13px",
      color: "#82969e",
      marginTop: "7px",
    },
    logoutButton: {
      background: "#ffffff",
      border: "1px solid #dce7e8",
      color: "#526b74",
      padding: "10px 16px",
      borderRadius: "8px",
      cursor: "pointer",
      fontWeight: "600",
    },
    statsGrid: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))",
      gap: "17px",
      marginBottom: "23px",
    },
    statCard: {
      background: "#ffffff",
      border: "1px solid #e7eeee",
      borderRadius: "13px",
      padding: "20px",
    },
    statIcon: {
      fontSize: "22px",
      marginBottom: "15px",
    },
    statTitle: {
      color: "#82969e",
      fontSize: "13px",
      marginBottom: "9px",
    },
    statValue: {
      fontSize: "27px",
      fontWeight: "700",
    },
    statChange: {
      color: "#07965a",
      fontSize: "12px",
      marginTop: "9px",
    },
    contentGrid: {
      display: "grid",
      gridTemplateColumns: "minmax(0, 1.6fr) minmax(250px, 1fr)",
      gap: "18px",
      marginBottom: "20px",
    },
    panel: {
      background: "#ffffff",
      border: "1px solid #e7eeee",
      borderRadius: "13px",
      padding: "21px",
      minWidth: 0,
    },
    panelTitle: {
      fontSize: "16px",
      fontWeight: "700",
      margin: "0 0 5px",
    },
    panelSubtitle: {
      color: "#82969e",
      fontSize: "12px",
      margin: "0 0 20px",
    },
    chart: {
      display: "flex",
      alignItems: "flex-end",
      justifyContent: "space-around",
      gap: "12px",
      height: "205px",
      paddingTop: "10px",
    },
    chartColumn: {
      flex: 1,
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "flex-end",
      height: "100%",
      gap: "9px",
    },
    bar: {
      width: "65%",
      maxWidth: "38px",
      minHeight: "8px",
      borderRadius: "6px 6px 0 0",
      background: "#078895",
    },
    chartLabel: {
      fontSize: "11px",
      color: "#82969e",
    },
    activityItem: {
      display: "flex",
      alignItems: "flex-start",
      gap: "12px",
      padding: "13px 0",
      borderBottom: "1px solid #edf1f1",
    },
    activityIcon: {
      width: "35px",
      height: "35px",
      borderRadius: "9px",
      background: "#edf6f5",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      flexShrink: 0,
    },
    activityTitle: {
      fontSize: "13px",
      fontWeight: "600",
      marginBottom: "4px",
    },
    activityDetail: {
      color: "#82969e",
      fontSize: "11px",
    },
    activityTime: {
      color: "#9aabb0",
      fontSize: "10px",
      marginTop: "5px",
    },
    destinationRow: {
      marginBottom: "19px",
    },
    destinationInfo: {
      display: "flex",
      justifyContent: "space-between",
      gap: "10px",
      fontSize: "12px",
      marginBottom: "8px",
    },
    progressBackground: {
      height: "7px",
      borderRadius: "10px",
      background: "#edf2f2",
      overflow: "hidden",
    },
    progress: {
      height: "100%",
      borderRadius: "10px",
      background: "#078895",
    },
    placeholder: {
      background: "#ffffff",
      border: "1px solid #e7eeee",
      borderRadius: "13px",
      padding: "35px 25px",
      textAlign: "center",
    },
  };

  return (
    <div style={styles.layout}>
      {/* SIDEBAR */}
      <aside style={styles.sidebar}>
        <div>
          <div style={styles.brand}>
            <h2 style={styles.brandTitle}>Ratnagiri Tourism</h2>
            <div style={styles.brandSubtitle}>
              Administration Panel
            </div>
          </div>

          <nav style={styles.menu}>
            {menuItems.map((item) => (
              <button
                key={item.name}
                onClick={() => setActivePage(item.name)}
                style={{
                  ...styles.menuButton,
                  ...(activePage === item.name ? styles.activeMenu : {}),
                }}
              >
                <span style={{ fontSize: "17px", width: "19px" }}>
                  {item.icon}
                </span>
                {item.name}
              </button>
            ))}
          </nav>
        </div>

        <div style={styles.profile}>
          <div style={styles.profileRow}>
            <div style={styles.avatar}>A</div>
            <div>
              <div style={{ fontSize: "14px", fontWeight: "700" }}>
                Administrator
              </div>
              <div
                style={{
                  fontSize: "12px",
                  color: "#82969e",
                  marginTop: "4px",
                }}
              >
                Website Owner
              </div>
            </div>
          </div>

          <button
            onClick={handleLogout}
            style={{
              ...styles.logoutButton,
              width: "100%",
              marginTop: "16px",
            }}
          >
            ↪ Logout
          </button>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main style={styles.main}>
        <header style={styles.topbar}>
          <div>
            <h1 style={styles.pageTitle}>
              {activePage === "Dashboard"
                ? "Dashboard Overview"
                : activePage}
            </h1>
            <p style={styles.subtitle}>
              Welcome back! Here's what's happening with your tourism website.
            </p>
          </div>

          <button
            style={styles.logoutButton}
            onClick={handleLogout}
          >
            ↪ Logout
          </button>
        </header>

        {/* DASHBOARD OVERVIEW */}
        {activePage === "Dashboard" ? (
          <>
            <section style={styles.statsGrid}>
              {stats.map((stat) => (
                <div key={stat.title} style={styles.statCard}>
                  <div style={styles.statIcon}>{stat.icon}</div>
                  <div style={styles.statTitle}>{stat.title}</div>
                  <div style={styles.statValue}>{stat.value}</div>
                  <div style={styles.statChange}>
                    {stat.change} this month
                  </div>
                </div>
              ))}
            </section>

            <section style={styles.contentGrid}>
              <div style={styles.panel}>
                <h3 style={styles.panelTitle}>Weekly Visitors</h3>
                <p style={styles.panelSubtitle}>
                  Visitor activity throughout the week
                </p>

                <div style={styles.chart}>
                  {weeklyVisitors.map((item) => (
                    <div key={item.day} style={styles.chartColumn}>
                      <div
                        style={{
                          ...styles.bar,
                          height: `${item.value}%`,
                        }}
                      />
                      <span style={styles.chartLabel}>{item.day}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div style={styles.panel}>
                <h3 style={styles.panelTitle}>Recent Activities</h3>
                <p style={styles.panelSubtitle}>
                  Latest updates from your website
                </p>

                {recentActivities.map((item, index) => (
                  <div
                    key={index}
                    style={{
                      ...styles.activityItem,
                      borderBottom:
                        index === recentActivities.length - 1
                          ? "none"
                          : "1px solid #edf1f1",
                    }}
                  >
                    <div style={styles.activityIcon}>{item.icon}</div>
                    <div>
                      <div style={styles.activityTitle}>
                        {item.title}
                      </div>
                      <div style={styles.activityDetail}>
                        {item.detail}
                      </div>
                      <div style={styles.activityTime}>
                        {item.time}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section style={styles.panel}>
              <h3 style={styles.panelTitle}>Popular Destinations</h3>
              <p style={styles.panelSubtitle}>
                Most visited destinations on your website
              </p>

              {popularDestinations.map((place) => (
                <div key={place.name} style={styles.destinationRow}>
                  <div style={styles.destinationInfo}>
                    <strong>{place.name}</strong>
                    <span style={{ color: "#82969e" }}>
                      {place.visitors} visitors
                    </span>
                  </div>

                  <div style={styles.progressBackground}>
                    <div
                      style={{
                        ...styles.progress,
                        width: `${place.percentage}%`,
                      }}
                    />
                  </div>
                </div>
              ))}
            </section>

            <p
              style={{
                color: "#94a6ac",
                fontSize: "11px",
                marginTop: "16px",
              }}
            >
              Dashboard statistics and activities are currently demonstration
              data. They will be connected to the backend later.
            </p>
          </>
        ) : activePage === "Destinations" ? (
          <DestinationManagement />
        ) : activePage === "Hotels & Stays" ? (
          <HotelManagement />
        ) : activePage === "Restaurants" ? (
          <RestaurantManagement />
        ) : activePage === "Emergency Services" ? (
          <EmergencyManagement />
        ) : (
          <section style={styles.placeholder}>
            <div style={{ fontSize: "42px", marginBottom: "15px" }}>
              {menuItems.find((item) => item.name === activePage)?.icon}
            </div>

            <h2 style={{ fontSize: "21px", marginBottom: "10px" }}>
              {activePage} Management
            </h2>

            <p
              style={{
                color: "#82969e",
                fontSize: "13px",
                maxWidth: "480px",
                lineHeight: 1.7,
                margin: "0 auto",
              }}
            >
              The {activePage.toLowerCase()} management module is planned for
              the next development stage. We will add its features while
              keeping the existing dashboard and management modules intact.
            </p>
          </section>
        )}
      </main>
    </div>
  );
}
