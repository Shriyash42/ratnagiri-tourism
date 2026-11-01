
import { useMemo, useState } from "react";

const initialServices = [
  {
    id: 1,
    name: "District Civil Hospital",
    type: "Hospital",
    location: "Ratnagiri City",
    address: "Ratnagiri, Maharashtra",
    contact: "",
    openingHours: "24 Hours",
    image: "",
    status: "Active",
    description: "Government hospital providing medical and emergency care.",
  },
  {
    id: 2,
    name: "Ratnagiri Police Station",
    type: "Police Station",
    location: "Ratnagiri City",
    address: "Ratnagiri, Maharashtra",
    contact: "",
    openingHours: "24 Hours",
    image: "",
    status: "Active",
    description: "Police assistance and law enforcement services.",
  },
  {
    id: 3,
    name: "Emergency Ambulance Service",
    type: "Ambulance",
    location: "Ratnagiri",
    address: "Ratnagiri, Maharashtra",
    contact: "",
    openingHours: "24 Hours",
    image: "",
    status: "Active",
    description: "Ambulance service for medical emergencies.",
  },
  {
    id: 4,
    name: "Fire and Emergency Services",
    type: "Fire Station",
    location: "Ratnagiri City",
    address: "Ratnagiri, Maharashtra",
    contact: "",
    openingHours: "24 Hours",
    image: "",
    status: "Active",
    description: "Fire rescue and emergency response services.",
  },
];

const emptyForm = {
  name: "",
  type: "Hospital",
  location: "",
  address: "",
  contact: "",
  openingHours: "24 Hours",
  image: "",
  status: "Active",
  description: "",
};

export default function EmergencyManagement() {
  const [services, setServices] = useState(initialServices);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("All Categories");
  const [statusFilter, setStatusFilter] = useState("All Statuses");

  const activeCount = services.filter(
    (service) => service.status === "Active"
  ).length;

  const inactiveCount = services.length - activeCount;

  const filteredServices = useMemo(() => {
    return services.filter((service) => {
      const searchText =
        `${service.name} ${service.type} ${service.location} ${service.address}`.toLowerCase();

      const matchesSearch = searchText.includes(search.toLowerCase());

      const matchesType =
        typeFilter === "All Categories" || service.type === typeFilter;

      const matchesStatus =
        statusFilter === "All Statuses" ||
        service.status === statusFilter;

      return matchesSearch && matchesType && matchesStatus;
    });
  }, [services, search, typeFilter, statusFilter]);

  const openAddForm = () => {
    setEditingId(null);
    setForm(emptyForm);
    setShowForm(true);
  };

  const openEditForm = (service) => {
    setEditingId(service.id);
    setForm({ ...service });
    setShowForm(true);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((current) => ({
      ...current,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !form.name.trim() ||
      !form.location.trim() ||
      !form.address.trim()
    ) {
      alert("Please fill in the service name, location and address.");
      return;
    }

    const serviceData = {
      ...form,
      name: form.name.trim(),
      location: form.location.trim(),
      address: form.address.trim(),
      contact: form.contact.trim(),
    };

    if (editingId !== null) {
      setServices((current) =>
        current.map((service) =>
          service.id === editingId
            ? { ...service, ...serviceData }
            : service
        )
      );
    } else {
      setServices((current) => [
        ...current,
        {
          ...serviceData,
          id: Date.now(),
        },
      ]);
    }

    setShowForm(false);
    setEditingId(null);
    setForm(emptyForm);
  };

  const deleteService = (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this emergency service?"
    );

    if (confirmed) {
      setServices((current) =>
        current.filter((service) => service.id !== id)
      );
    }
  };

  const styles = {
    page: {
      display: "flex",
      flexDirection: "column",
      gap: "22px",
      color: "#17313b",
    },
    stats: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(170px, 1fr))",
      gap: "16px",
    },
    statCard: {
      background: "#ffffff",
      border: "1px solid #e6eeee",
      borderRadius: "14px",
      padding: "20px",
    },
    statLabel: {
      color: "#82969e",
      fontSize: "13px",
      marginBottom: "10px",
    },
    statValue: {
      fontSize: "27px",
      fontWeight: "700",
    },
    panel: {
      background: "#ffffff",
      border: "1px solid #e6eeee",
      borderRadius: "15px",
      padding: "23px",
    },
    toolbar: {
      display: "grid",
      gridTemplateColumns: "2fr 1fr 1fr",
      gap: "10px",
      marginTop: "20px",
    },
    input: {
      width: "100%",
      minWidth: 0,
      boxSizing: "border-box",
      padding: "13px",
      border: "1px solid #dce6e8",
      borderRadius: "9px",
      fontSize: "14px",
      outlineColor: "#078895",
      background: "#ffffff",
      color: "#17313b",
    },
    button: {
      background: "#078895",
      color: "#ffffff",
      border: "none",
      borderRadius: "9px",
      padding: "12px 17px",
      fontWeight: "600",
      cursor: "pointer",
    },
    grid: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(235px, 1fr))",
      gap: "18px",
    },
    card: {
      background: "#ffffff",
      border: "1px solid #e6eeee",
      borderRadius: "15px",
      overflow: "hidden",
      minWidth: 0,
    },
    image: {
      width: "100%",
      height: "155px",
      objectFit: "cover",
      background: "#edf5f4",
      display: "block",
    },
    imagePlaceholder: {
      height: "155px",
      background: "#edf5f4",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      flexDirection: "column",
      color: "#78909a",
      gap: "8px",
      fontSize: "13px",
    },
    cardBody: {
      padding: "17px",
    },
    tag: {
      fontSize: "11px",
      padding: "6px 10px",
      borderRadius: "20px",
      background: "#edf5f5",
      color: "#078895",
    },
    active: {
      fontSize: "11px",
      padding: "6px 10px",
      borderRadius: "20px",
      background: "#e9f7ef",
      color: "#07965a",
    },
    inactive: {
      fontSize: "11px",
      padding: "6px 10px",
      borderRadius: "20px",
      background: "#fff0ee",
      color: "#d94a3e",
    },
    secondaryButton: {
      flex: 1,
      padding: "10px",
      borderRadius: "8px",
      border: "1px solid #cfe5e5",
      background: "#f0f8f7",
      color: "#078895",
      cursor: "pointer",
    },
    deleteButton: {
      padding: "10px 14px",
      borderRadius: "8px",
      border: "1px solid #f3d5d1",
      background: "#fff6f5",
      color: "#d94a3e",
      cursor: "pointer",
    },
    label: {
      display: "block",
      fontSize: "13px",
      fontWeight: "600",
      marginBottom: "8px",
      color: "#36515b",
    },
    formGrid: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))",
      gap: "17px",
    },
  };

  return (
    <div style={styles.page}>
      {/* SUMMARY CARDS */}
      <div style={styles.stats}>
        <div style={styles.statCard}>
          <div style={styles.statLabel}>Total Services</div>
          <div style={styles.statValue}>{services.length}</div>
        </div>

        <div style={styles.statCard}>
          <div style={styles.statLabel}>Active Services</div>
          <div style={styles.statValue}>{activeCount}</div>
        </div>

        <div style={styles.statCard}>
          <div style={styles.statLabel}>Inactive Services</div>
          <div style={styles.statValue}>{inactiveCount}</div>
        </div>
      </div>

      {/* TOOLBAR */}
      <section style={styles.panel}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: "15px",
            flexWrap: "wrap",
          }}
        >
          <div>
            <h3 style={{ margin: 0, fontSize: "19px" }}>
              Emergency Services
            </h3>
            <p style={{ color: "#82969e", fontSize: "13px", marginBottom: 0 }}>
              Manage hospitals, police stations, ambulances and fire stations.
            </p>
          </div>

          <button style={styles.button} onClick={openAddForm}>
            + Add Emergency Service
          </button>
        </div>

        <div style={styles.toolbar}>
          <input
            style={styles.input}
            placeholder="Search service or location..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <select
            style={styles.input}
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
          >
            <option>All Categories</option>
            <option>Hospital</option>
            <option>Police Station</option>
            <option>Ambulance</option>
            <option>Fire Station</option>
            <option>Other</option>
          </select>

          <select
            style={styles.input}
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option>All Statuses</option>
            <option>Active</option>
            <option>Inactive</option>
          </select>
        </div>

        <p style={{ color: "#82969e", fontSize: "12px", marginBottom: 0 }}>
          Showing {filteredServices.length} of {services.length} services
        </p>
      </section>

      {/* ADD / EDIT FORM */}
      {showForm && (
        <section style={styles.panel}>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              gap: "12px",
              marginBottom: "22px",
            }}
          >
            <div>
              <h3 style={{ margin: 0 }}>
                {editingId !== null
                  ? "Edit Emergency Service"
                  : "Add New Emergency Service"}
              </h3>
              <p style={{ color: "#82969e", fontSize: "13px" }}>
                Enter the emergency service details below.
              </p>
            </div>

            <button
              type="button"
              style={{
                ...styles.secondaryButton,
                flex: "initial",
                padding: "9px 13px",
                background: "#ffffff",
              }}
              onClick={() => setShowForm(false)}
            >
              ✕ Close
            </button>
          </div>

          <form onSubmit={handleSubmit}>
            <div style={styles.formGrid}>
              <div>
                <label style={styles.label}>Service Name *</label>
                <input
                  style={styles.input}
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="e.g. District Hospital"
                  required
                />
              </div>

              <div>
                <label style={styles.label}>Service Category *</label>
                <select
                  style={styles.input}
                  name="type"
                  value={form.type}
                  onChange={handleChange}
                >
                  <option>Hospital</option>
                  <option>Police Station</option>
                  <option>Ambulance</option>
                  <option>Fire Station</option>
                  <option>Other</option>
                </select>
              </div>

              <div>
                <label style={styles.label}>Location *</label>
                <input
                  style={styles.input}
                  name="location"
                  value={form.location}
                  onChange={handleChange}
                  placeholder="e.g. Ratnagiri City"
                  required
                />
              </div>

              <div>
                <label style={styles.label}>Contact Number</label>
                <input
                  style={styles.input}
                  type="tel"
                  name="contact"
                  value={form.contact}
                  onChange={handleChange}
                  placeholder="Enter verified contact number"
                />
              </div>

              <div>
                <label style={styles.label}>Opening Hours</label>
                <input
                  style={styles.input}
                  name="openingHours"
                  value={form.openingHours}
                  onChange={handleChange}
                  placeholder="e.g. 24 Hours"
                />
              </div>

              <div>
                <label style={styles.label}>Status</label>
                <select
                  style={styles.input}
                  name="status"
                  value={form.status}
                  onChange={handleChange}
                >
                  <option>Active</option>
                  <option>Inactive</option>
                </select>
              </div>
            </div>

            <div style={{ marginTop: "18px" }}>
              <label style={styles.label}>Complete Address *</label>
              <input
                style={styles.input}
                name="address"
                value={form.address}
                onChange={handleChange}
                placeholder="Enter complete address"
                required
              />
            </div>

            <div style={{ marginTop: "18px" }}>
              <label style={styles.label}>Image URL</label>
              <input
                style={styles.input}
                name="image"
                value={form.image}
                onChange={handleChange}
                placeholder="https://example.com/service-image.jpg"
              />
            </div>

            <div style={{ marginTop: "18px" }}>
              <label style={styles.label}>Description</label>
              <textarea
                style={{
                  ...styles.input,
                  minHeight: "95px",
                  resize: "vertical",
                }}
                name="description"
                value={form.description}
                onChange={handleChange}
                placeholder="Write a short description..."
              />
            </div>

            <div
              style={{
                display: "flex",
                justifyContent: "flex-end",
                gap: "10px",
                marginTop: "20px",
                flexWrap: "wrap",
              }}
            >
              <button
                type="button"
                style={{
                  ...styles.secondaryButton,
                  flex: "initial",
                  padding: "12px 18px",
                  background: "#ffffff",
                }}
                onClick={() => setShowForm(false)}
              >
                Cancel
              </button>

              <button type="submit" style={styles.button}>
                {editingId !== null ? "Save Changes" : "Add Service"}
              </button>
            </div>
          </form>
        </section>
      )}

      {/* SERVICE CARDS */}
      {filteredServices.length === 0 ? (
        <section
          style={{
            ...styles.panel,
            textAlign: "center",
            padding: "45px 20px",
          }}
        >
          <div style={{ fontSize: "35px" }}>🚑</div>
          <h3>No emergency services found</h3>
          <p style={{ color: "#82969e", fontSize: "13px" }}>
            Try changing your search or filters, or add a new service.
          </p>
        </section>
      ) : (
        <div style={styles.grid}>
          {filteredServices.map((service) => (
            <article key={service.id} style={styles.card}>
              {service.image ? (
                <img
                  src={service.image}
                  alt={service.name}
                  style={styles.image}
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                  }}
                />
              ) : (
                <div style={styles.imagePlaceholder}>
                  <span style={{ fontSize: "25px" }}>🚑</span>
                  Emergency Service Image
                </div>
              )}

              <div style={styles.cardBody}>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    gap: "8px",
                    marginBottom: "15px",
                  }}
                >
                  <span style={styles.tag}>{service.type}</span>

                  <span
                    style={
                      service.status === "Active"
                        ? styles.active
                        : styles.inactive
                    }
                  >
                    {service.status}
                  </span>
                </div>

                <h3 style={{ fontSize: "16px", margin: "0 0 9px" }}>
                  {service.name}
                </h3>

                <p
                  style={{
                    color: "#82969e",
                    fontSize: "12px",
                    margin: "0 0 9px",
                  }}
                >
                  📍 {service.location}
                </p>

                <p
                  style={{
                    color: "#607983",
                    fontSize: "12px",
                    lineHeight: 1.6,
                  }}
                >
                  {service.address}
                </p>

                <div
                  style={{
                    borderTop: "1px solid #edf0f0",
                    paddingTop: "12px",
                    marginTop: "12px",
                  }}
                >
                  <p style={{ fontSize: "12px", margin: "5px 0" }}>
                    <strong>Contact:</strong>{" "}
                    {service.contact || "Not added"}
                  </p>

                  <p style={{ fontSize: "12px", margin: "5px 0" }}>
                    <strong>Hours:</strong> {service.openingHours}
                  </p>
                </div>

                <p
                  style={{
                    fontSize: "12px",
                    color: "#78909a",
                    lineHeight: 1.6,
                  }}
                >
                  {service.description || "No description added."}
                </p>

                <div style={{ display: "flex", gap: "9px", marginTop: "15px" }}>
                  <button
                    style={styles.secondaryButton}
                    onClick={() => openEditForm(service)}
                  >
                    ✎ Edit
                  </button>

                  <button
                    style={styles.deleteButton}
                    onClick={() => deleteService(service.id)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      <p style={{ color: "#82969e", fontSize: "12px", margin: 0 }}>
        Note: Sample records are for the frontend preview only. Verify all
        emergency service names, addresses and contact numbers before
        publishing. Changes currently reset when the page is refreshed.
      </p>
    </div>
  );
}
