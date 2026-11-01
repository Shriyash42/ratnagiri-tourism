
import { useMemo, useState } from "react";

const initialHotels = [
  {
    id: 1,
    name: "Konkan Crown Resort",
    type: "Resort",
    location: "Ganpatipule, Ratnagiri",
    price: "3500",
    rating: "4.5",
    image: "",
    facilities: "Swimming Pool, Wi-Fi, Restaurant, Parking",
    status: "Active",
    description:
      "A comfortable resort for visitors exploring Ganpatipule and nearby beaches.",
  },
  {
    id: 2,
    name: "Sea View Homestay",
    type: "Homestay",
    location: "Aare-Ware, Ratnagiri",
    price: "1800",
    rating: "4.3",
    image: "",
    facilities: "Sea View, Wi-Fi, Parking, Home Food",
    status: "Active",
    description:
      "A peaceful homestay with beautiful coastal surroundings.",
  },
  {
    id: 3,
    name: "Ratnagiri Heritage Hotel",
    type: "Hotel",
    location: "Ratnagiri City",
    price: "2500",
    rating: "4.2",
    image: "",
    facilities: "Wi-Fi, Restaurant, AC, Parking",
    status: "Active",
    description:
      "A convenient accommodation option for visitors exploring Ratnagiri city.",
  },
  {
    id: 4,
    name: "Konkan Nature Guest House",
    type: "Guest House",
    location: "Pawas, Ratnagiri",
    price: "1200",
    rating: "4.0",
    image: "",
    facilities: "Garden, Parking, Home Food",
    status: "Inactive",
    description:
      "A simple guest house surrounded by a peaceful village atmosphere.",
  },
];

const emptyForm = {
  name: "",
  type: "Hotel",
  location: "",
  price: "",
  rating: "",
  image: "",
  facilities: "",
  status: "Active",
  description: "",
};

export default function HotelManagement() {
  const [hotels, setHotels] = useState(initialHotels);
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyForm);

  const filteredHotels = useMemo(() => {
    return hotels.filter((hotel) => {
      const matchesSearch = [
        hotel.name,
        hotel.type,
        hotel.location,
      ]
        .join(" ")
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesType =
        typeFilter === "All" || hotel.type === typeFilter;

      const matchesStatus =
        statusFilter === "All" || hotel.status === statusFilter;

      return matchesSearch && matchesType && matchesStatus;
    });
  }, [hotels, search, typeFilter, statusFilter]);

  const activeCount = hotels.filter(
    (hotel) => hotel.status === "Active"
  ).length;

  const openAddForm = () => {
    setEditingId(null);
    setForm({ ...emptyForm });
    setShowForm(true);
  };

  const openEditForm = (hotel) => {
    setEditingId(hotel.id);
    setForm({
      name: hotel.name,
      type: hotel.type,
      location: hotel.location,
      price: hotel.price,
      rating: hotel.rating,
      image: hotel.image,
      facilities: hotel.facilities,
      status: hotel.status,
      description: hotel.description,
    });
    setShowForm(true);
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (
      !form.name.trim() ||
      !form.location.trim() ||
      !form.price.trim()
    ) {
      alert("Please enter the accommodation name, location and price.");
      return;
    }

    if (Number(form.price) < 0) {
      alert("Price cannot be negative.");
      return;
    }

    if (form.rating && (Number(form.rating) < 0 || Number(form.rating) > 5)) {
      alert("Rating must be between 0 and 5.");
      return;
    }

    if (editingId !== null) {
      setHotels((current) =>
        current.map((hotel) =>
          hotel.id === editingId
            ? { ...hotel, ...form }
            : hotel
        )
      );
    } else {
      setHotels((current) => [
        ...current,
        {
          ...form,
          id: Date.now(),
        },
      ]);
    }

    setShowForm(false);
    setEditingId(null);
    setForm({ ...emptyForm });
  };

  const deleteHotel = (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this accommodation listing from this preview?"
    );

    if (confirmed) {
      setHotels((current) =>
        current.filter((hotel) => hotel.id !== id)
      );
    }
  };

  const inputStyle = {
    width: "100%",
    boxSizing: "border-box",
    padding: "11px 12px",
    border: "1px solid #dfe8e8",
    borderRadius: "8px",
    outline: "none",
    fontSize: "13px",
    background: "#fff",
    color: "#263b3d",
  };

  const labelStyle = {
    display: "block",
    fontSize: "12px",
    fontWeight: "600",
    marginBottom: "7px",
    color: "#526767",
  };

  return (
    <div style={{ display: "grid", gap: "20px" }}>
      {/* SUMMARY CARDS */}
      <section style={styles.statsGrid}>
        {[
          ["Total Listings", hotels.length, "🏨"],
          ["Active Listings", activeCount, "✓"],
          ["Inactive Listings", hotels.length - activeCount, "◷"],
        ].map(([title, value, icon]) => (
          <div style={styles.statCard} key={title}>
            <span style={styles.statIcon}>{icon}</span>
            <p style={styles.statTitle}>{title}</p>
            <h2 style={styles.statValue}>{value}</h2>
          </div>
        ))}
      </section>

      {/* TOOLBAR */}
      <section style={styles.panel}>
        <div style={styles.toolbar}>
          <div>
            <h2 style={styles.heading}>Hotels & Stays</h2>
            <p style={styles.muted}>
              Manage hotels, resorts, homestays and guest houses.
            </p>
          </div>

          <button style={styles.primaryButton} onClick={openAddForm}>
            + Add Accommodation
          </button>
        </div>

        <div style={styles.filters}>
          <input
            style={inputStyle}
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search name, location or type..."
            aria-label="Search accommodations"
          />

          <select
            style={inputStyle}
            value={typeFilter}
            onChange={(event) => setTypeFilter(event.target.value)}
            aria-label="Filter by accommodation type"
          >
            <option value="All">All Types</option>
            <option value="Hotel">Hotel</option>
            <option value="Resort">Resort</option>
            <option value="Homestay">Homestay</option>
            <option value="Guest House">Guest House</option>
          </select>

          <select
            style={inputStyle}
            value={statusFilter}
            onChange={(event) => setStatusFilter(event.target.value)}
            aria-label="Filter by status"
          >
            <option value="All">All Statuses</option>
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
          </select>
        </div>

        <div style={styles.resultText}>
          Showing {filteredHotels.length} of {hotels.length} listings
        </div>
      </section>

      {/* ADD / EDIT FORM */}
      {showForm && (
        <section style={styles.panel}>
          <div style={styles.toolbar}>
            <div>
              <h2 style={styles.heading}>
                {editingId !== null
                  ? "Edit Accommodation"
                  : "Add New Accommodation"}
              </h2>
              <p style={styles.muted}>
                Enter the accommodation details below.
              </p>
            </div>

            <button
              style={styles.cancelButton}
              type="button"
              onClick={() => setShowForm(false)}
            >
              ✕ Close
            </button>
          </div>

          <form onSubmit={handleSubmit}>
            <div style={styles.formGrid}>
              <label>
                <span style={labelStyle}>Accommodation Name *</span>
                <input
                  style={inputStyle}
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="e.g. Konkan Beach Resort"
                  required
                />
              </label>

              <label>
                <span style={labelStyle}>Accommodation Type *</span>
                <select
                  style={inputStyle}
                  name="type"
                  value={form.type}
                  onChange={handleChange}
                >
                  <option>Hotel</option>
                  <option>Resort</option>
                  <option>Homestay</option>
                  <option>Guest House</option>
                </select>
              </label>

              <label>
                <span style={labelStyle}>Location *</span>
                <input
                  style={inputStyle}
                  name="location"
                  value={form.location}
                  onChange={handleChange}
                  placeholder="e.g. Ganpatipule, Ratnagiri"
                  required
                />
              </label>

              <label>
                <span style={labelStyle}>Price per Night (₹) *</span>
                <input
                  style={inputStyle}
                  name="price"
                  type="number"
                  min="0"
                  value={form.price}
                  onChange={handleChange}
                  placeholder="e.g. 2500"
                  required
                />
              </label>

              <label>
                <span style={labelStyle}>Rating (0–5)</span>
                <input
                  style={inputStyle}
                  name="rating"
                  type="number"
                  min="0"
                  max="5"
                  step="0.1"
                  value={form.rating}
                  onChange={handleChange}
                  placeholder="e.g. 4.5"
                />
              </label>

              <label>
                <span style={labelStyle}>Status</span>
                <select
                  style={inputStyle}
                  name="status"
                  value={form.status}
                  onChange={handleChange}
                >
                  <option>Active</option>
                  <option>Inactive</option>
                </select>
              </label>

              <label style={{ gridColumn: "1 / -1" }}>
                <span style={labelStyle}>Image URL</span>
                <input
                  style={inputStyle}
                  name="image"
                  type="url"
                  value={form.image}
                  onChange={handleChange}
                  placeholder="https://example.com/hotel-image.jpg"
                />
              </label>

              <label style={{ gridColumn: "1 / -1" }}>
                <span style={labelStyle}>Facilities</span>
                <input
                  style={inputStyle}
                  name="facilities"
                  value={form.facilities}
                  onChange={handleChange}
                  placeholder="Wi-Fi, AC, Swimming Pool, Parking..."
                />
              </label>

              <label style={{ gridColumn: "1 / -1" }}>
                <span style={labelStyle}>Description</span>
                <textarea
                  style={{ ...inputStyle, minHeight: "90px", resize: "vertical" }}
                  name="description"
                  value={form.description}
                  onChange={handleChange}
                  placeholder="Write a short accommodation description..."
                />
              </label>
            </div>

            <div style={styles.formActions}>
              <button type="button" style={styles.cancelButton} onClick={() => setShowForm(false)}>
                Cancel
              </button>
              <button type="submit" style={styles.primaryButton}>
                {editingId !== null ? "Save Changes" : "Add Accommodation"}
              </button>
            </div>
          </form>
        </section>
      )}

      {/* ACCOMMODATION CARDS */}
      <section style={styles.cardsGrid}>
        {filteredHotels.map((hotel) => (
          <article style={styles.hotelCard} key={hotel.id}>
            {hotel.image ? (
              <img
                src={hotel.image}
                alt={hotel.name}
                style={styles.hotelImage}
                onError={(event) => {
                  event.currentTarget.style.display = "none";
                }}
              />
            ) : (
              <div style={styles.imagePlaceholder}>
                <span>🏨</span>
                <small>Accommodation Image</small>
              </div>
            )}

            <div style={styles.cardBody}>
              <div style={styles.cardTop}>
                <span style={styles.typeBadge}>{hotel.type}</span>
                <span
                  style={{
                    ...styles.statusBadge,
                    ...(hotel.status === "Active"
                      ? styles.activeBadge
                      : styles.inactiveBadge),
                  }}
                >
                  {hotel.status}
                </span>
              </div>

              <h3 style={styles.hotelName}>{hotel.name}</h3>

              <p style={styles.location}>📍 {hotel.location}</p>

              <div style={styles.priceRow}>
                <strong>₹{Number(hotel.price).toLocaleString("en-IN")}</strong>
                <span>/ night</span>
                {hotel.rating && (
                  <span style={styles.rating}>★ {hotel.rating}</span>
                )}
              </div>

              {hotel.facilities && (
                <p style={styles.facilities}>
                  <strong>Facilities:</strong> {hotel.facilities}
                </p>
              )}

              {hotel.description && (
                <p style={styles.description}>{hotel.description}</p>
              )}

              <div style={styles.cardActions}>
                <button
                  style={styles.editButton}
                  onClick={() => openEditForm(hotel)}
                >
                  ✎ Edit
                </button>

                <button
                  style={styles.deleteButton}
                  onClick={() => deleteHotel(hotel.id)}
                >
                  Delete
                </button>
              </div>
            </div>
          </article>
        ))}

        {filteredHotels.length === 0 && (
          <div style={styles.emptyState}>
            <div style={{ fontSize: "35px" }}>🏨</div>
            <h3>No accommodations found</h3>
            <p>Try changing your search or filters, or add a new listing.</p>
          </div>
        )}
      </section>

      <p style={styles.demoNote}>
        Preview mode: changes are temporary and will reset when this page reloads.
        Database storage will be added during backend integration.
      </p>
    </div>
  );
}

const styles = {
  statsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(170px, 1fr))",
    gap: "15px",
  },
  statCard: {
    background: "#fff",
    border: "1px solid #edf0f0",
    borderRadius: "12px",
    padding: "17px",
  },
  statIcon: { fontSize: "22px" },
  statTitle: { color: "#819090", fontSize: "12px", marginBottom: "5px" },
  statValue: { fontSize: "25px", margin: 0, color: "#263b3d" },
  panel: {
    background: "#fff",
    border: "1px solid #edf0f0",
    borderRadius: "12px",
    padding: "21px",
    minWidth: 0,
  },
  toolbar: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: "15px",
    flexWrap: "wrap",
    marginBottom: "18px",
  },
  heading: { fontSize: "17px", margin: "0 0 5px", color: "#263b3d" },
  muted: { color: "#899999", fontSize: "12px", margin: 0, lineHeight: 1.6 },
  primaryButton: {
    border: "none",
    borderRadius: "8px",
    padding: "11px 15px",
    background: "#087f8c",
    color: "#fff",
    cursor: "pointer",
    fontWeight: "600",
    fontSize: "12px",
  },
  cancelButton: {
    border: "1px solid #dfe8e8",
    borderRadius: "8px",
    padding: "10px 13px",
    background: "#fff",
    color: "#526767",
    cursor: "pointer",
    fontSize: "12px",
  },
  filters: {
    display: "grid",
    gridTemplateColumns: "minmax(180px, 2fr) repeat(2, minmax(130px, 1fr))",
    gap: "10px",
  },
  resultText: { marginTop: "14px", fontSize: "11px", color: "#899999" },
  formGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))",
    gap: "16px",
  },
  formActions: {
    display: "flex",
    justifyContent: "flex-end",
    gap: "10px",
    marginTop: "20px",
  },
  cardsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
    gap: "17px",
  },
  hotelCard: {
    background: "#fff",
    border: "1px solid #e9eeee",
    borderRadius: "12px",
    overflow: "hidden",
    minWidth: 0,
  },
  hotelImage: {
    width: "100%",
    height: "165px",
    objectFit: "cover",
    display: "block",
    background: "#edf3f3",
  },
  imagePlaceholder: {
    height: "165px",
    background: "#edf5f4",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    gap: "8px",
    color: "#829696",
  },
  cardBody: { padding: "16px" },
  cardTop: {
    display: "flex",
    justifyContent: "space-between",
    gap: "8px",
    alignItems: "center",
  },
  typeBadge: {
    background: "#edf5f4",
    color: "#087f8c",
    padding: "5px 8px",
    borderRadius: "15px",
    fontSize: "10px",
  },
  statusBadge: {
    padding: "5px 8px",
    borderRadius: "15px",
    fontSize: "10px",
  },
  activeBadge: { background: "#eaf7f0", color: "#279667" },
  inactiveBadge: { background: "#fff1ef", color: "#bb5146" },
  hotelName: { fontSize: "15px", margin: "13px 0 7px", color: "#263b3d" },
  location: { fontSize: "11px", color: "#849494", margin: "0 0 13px" },
  priceRow: {
    display: "flex",
    alignItems: "baseline",
    flexWrap: "wrap",
    gap: "5px",
    borderTop: "1px solid #f0f2f2",
    paddingTop: "12px",
    color: "#263b3d",
  },
  rating: { marginLeft: "auto", color: "#b47a24", fontSize: "11px" },
  facilities: { fontSize: "11px", lineHeight: 1.6, color: "#687b7b" },
  description: { fontSize: "11px", lineHeight: 1.6, color: "#849494" },
  cardActions: {
    display: "flex",
    gap: "9px",
    marginTop: "15px",
    paddingTop: "13px",
    borderTop: "1px solid #f0f2f2",
  },
  editButton: {
    flex: 1,
    padding: "9px",
    border: "1px solid #cfe5e3",
    borderRadius: "7px",
    background: "#f0f8f7",
    color: "#087f8c",
    cursor: "pointer",
    fontSize: "11px",
  },
  deleteButton: {
    padding: "9px 13px",
    border: "1px solid #f0d8d5",
    borderRadius: "7px",
    background: "#fff5f3",
    color: "#bb5146",
    cursor: "pointer",
    fontSize: "11px",
  },
  emptyState: {
    gridColumn: "1 / -1",
    background: "#fff",
    border: "1px dashed #dce7e7",
    borderRadius: "12px",
    padding: "35px 15px",
    textAlign: "center",
    color: "#718181",
  },
  demoNote: {
    color: "#9aa5a5",
    fontSize: "10px",
    textAlign: "center",
    margin: "0",
  },
};
