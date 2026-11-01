
import { useState } from "react";
import { PLACE_DETAILS } from "../../Data/placeDetails";

export default function DestinationManagement() {
  const [places, setPlaces] = useState(
    Object.values(PLACE_DETAILS).map((place) => ({ ...place }))
  );

  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState("");

  const emptyForm = {
    id: "",
    name: "",
    shortName: "",
    category: "Beach",
    location: "",
    heroImage: "",
    mapsUrl: "",
    overview: "",
  };

  const [form, setForm] = useState(emptyForm);

  const filteredPlaces = places.filter((place) =>
    `${place.name} ${place.category} ${place.location}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const openAddForm = () => {
    setEditingId(null);
    setForm(emptyForm);
    setShowForm(true);
  };

  const openEditForm = (place) => {
    setEditingId(place.id);
    setForm({
      id: place.id,
      name: place.name || "",
      shortName: place.shortName || "",
      category: place.category || "",
      location: place.location || "",
      heroImage: place.heroImage || "",
      mapsUrl: place.mapsUrl || "",
      overview: place.overview || "",
    });
    setShowForm(true);
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (editingId) {
      setPlaces((current) =>
        current.map((place) =>
          place.id === editingId
            ? { ...place, ...form }
            : place
        )
      );
    } else {
      const newId = form.id.trim().toLowerCase().replace(/\s+/g, "-");

      if (places.some((place) => place.id === newId)) {
        alert("A destination with this ID already exists.");
        return;
      }

      setPlaces((current) => [
        ...current,
        {
          ...form,
          id: newId,
          shortName: form.shortName || form.name,
          quickFacts: {
            openingHours: "Confirm locally",
            entryFee: "Confirm locally",
            bestTime: "October to March",
            duration: "1 to 2 hours",
          },
          highlights: [],
          sections: [],
          howToReach: { road: "", rail: "", local: "" },
          nearbyPlaces: [],
          visitorTips: [],
          sources: [],
        },
      ]);
    }

    setShowForm(false);
    setForm(emptyForm);
  };

  const deletePlace = (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to remove this destination from this preview?"
    );

    if (confirmed) {
      setPlaces((current) =>
        current.filter((place) => place.id !== id)
      );
    }
  };

  const inputStyle = {
    width: "100%",
    padding: "12px",
    border: "1px solid #dce5e5",
    borderRadius: "8px",
    fontSize: "13px",
    boxSizing: "border-box",
    outlineColor: "#087f8c",
  };

  const labelStyle = {
    display: "block",
    fontSize: "12px",
    fontWeight: "bold",
    marginBottom: "7px",
    color: "#526565",
  };

  return (
    <div>
      <div style={styles.toolbar}>
        <div>
          <h2 style={styles.heading}>All Destinations</h2>
          <p style={styles.description}>
            Manage the tourism destinations listed on your platform.
          </p>
        </div>

        <button style={styles.addButton} onClick={openAddForm}>
          + Add Destination
        </button>
      </div>

      <div style={styles.summary}>
        <strong>{places.length}</strong>
        <span>Total destinations in this preview</span>
      </div>

      <input
        style={styles.search}
        placeholder="Search by destination name, category or location..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {showForm && (
        <form onSubmit={handleSubmit} style={styles.form}>
          <h3 style={styles.formHeading}>
            {editingId ? "Edit Destination" : "Add New Destination"}
          </h3>

          <div style={styles.formGrid}>
            {!editingId && (
              <div>
                <label style={labelStyle}>Destination ID *</label>
                <input
                  name="id"
                  value={form.id}
                  onChange={handleChange}
                  placeholder="Example: tarkarli-beach"
                  style={inputStyle}
                  required
                />
              </div>
            )}

            <div>
              <label style={labelStyle}>Destination Name *</label>
              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Enter destination name"
                style={inputStyle}
                required
              />
            </div>

            <div>
              <label style={labelStyle}>Short Name</label>
              <input
                name="shortName"
                value={form.shortName}
                onChange={handleChange}
                placeholder="Short display name"
                style={inputStyle}
              />
            </div>

            <div>
              <label style={labelStyle}>Category *</label>
              <select
                name="category"
                value={form.category}
                onChange={handleChange}
                style={inputStyle}
                required
              >
                <option>Beach</option>
                <option>Fort</option>
                <option>Historical</option>
                <option>Temple & Beach</option>
                <option>Spiritual</option>
                <option>Nature</option>
                <option>Adventure</option>
                <option>Other</option>
              </select>
            </div>

            <div>
              <label style={labelStyle}>Location *</label>
              <input
                name="location"
                value={form.location}
                onChange={handleChange}
                placeholder="Location, Ratnagiri, Maharashtra"
                style={inputStyle}
                required
              />
            </div>

            <div style={{ gridColumn: "1 / -1" }}>
              <label style={labelStyle}>Hero Image URL</label>
              <input
                name="heroImage"
                value={form.heroImage}
                onChange={handleChange}
                placeholder="Paste image URL"
                style={inputStyle}
              />
            </div>

            <div style={{ gridColumn: "1 / -1" }}>
              <label style={labelStyle}>Google Maps URL</label>
              <input
                name="mapsUrl"
                value={form.mapsUrl}
                onChange={handleChange}
                placeholder="Paste Google Maps link"
                style={inputStyle}
              />
            </div>

            <div style={{ gridColumn: "1 / -1" }}>
              <label style={labelStyle}>Overview *</label>
              <textarea
                name="overview"
                value={form.overview}
                onChange={handleChange}
                placeholder="Write a description of this destination..."
                style={{ ...inputStyle, minHeight: "110px" }}
                required
              />
            </div>
          </div>

          <div style={styles.formActions}>
            <button
              type="button"
              style={styles.cancelButton}
              onClick={() => setShowForm(false)}
            >
              Cancel
            </button>

            <button type="submit" style={styles.addButton}>
              {editingId ? "Save Changes" : "Add Destination"}
            </button>
          </div>
        </form>
      )}

      <div style={styles.list}>
        {filteredPlaces.map((place) => (
          <div key={place.id} style={styles.card}>
            <img
              src={place.heroImage}
              alt={place.name}
              style={styles.image}
            />

            <div style={styles.cardContent}>
              <span style={styles.category}>{place.category}</span>
              <h3 style={styles.placeName}>{place.name}</h3>
              <p style={styles.location}>📍 {place.location}</p>
              <p style={styles.overview}>{place.overview}</p>

              <div style={styles.cardActions}>
                <button
                  style={styles.editButton}
                  onClick={() => openEditForm(place)}
                >
                  ✎ Edit
                </button>

                <button
                  style={styles.deleteButton}
                  onClick={() => deletePlace(place.id)}
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        ))}

        {filteredPlaces.length === 0 && (
          <p style={styles.noResults}>No destinations found.</p>
        )}
      </div>

      <p style={styles.note}>
        Preview mode: changes are held in temporary page state. They are not
        saved to the destination file or database yet.
      </p>
    </div>
  );
}

const styles = {
  toolbar: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    flexWrap: "wrap",
    gap: "15px",
    marginBottom: "20px",
  },
  heading: { margin: 0, fontSize: "19px", color: "#263b3d" },
  description: { color: "#829191", fontSize: "12px" },
  addButton: {
    background: "#087f8c",
    color: "white",
    border: "none",
    borderRadius: "8px",
    padding: "12px 17px",
    cursor: "pointer",
    fontWeight: "bold",
  },
  summary: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    background: "#e8f5f4",
    color: "#087f8c",
    padding: "15px",
    borderRadius: "10px",
    marginBottom: "16px",
  },
  search: {
    width: "100%",
    padding: "13px",
    border: "1px solid #e1e9e9",
    borderRadius: "8px",
    marginBottom: "20px",
    boxSizing: "border-box",
  },
  list: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
    gap: "17px",
  },
  card: {
    background: "white",
    border: "1px solid #e8eeee",
    borderRadius: "12px",
    overflow: "hidden",
  },
  image: {
    width: "100%",
    height: "155px",
    objectFit: "cover",
    background: "#edf3f3",
  },
  cardContent: { padding: "16px" },
  category: {
    fontSize: "10px",
    color: "#087f8c",
    background: "#e8f5f4",
    padding: "5px 9px",
    borderRadius: "15px",
  },
  placeName: { fontSize: "16px", margin: "12px 0 6px" },
  location: { color: "#819191", fontSize: "11px" },
  overview: {
    color: "#718181",
    fontSize: "12px",
    lineHeight: 1.6,
    minHeight: "58px",
  },
  cardActions: { display: "flex", gap: "9px", marginTop: "14px" },
  editButton: {
    flex: 1,
    padding: "9px",
    border: "none",
    borderRadius: "7px",
    background: "#e8f5f4",
    color: "#087f8c",
    cursor: "pointer",
  },
  deleteButton: {
    padding: "9px 13px",
    border: "none",
    borderRadius: "7px",
    background: "#fff0ee",
    color: "#bd5146",
    cursor: "pointer",
  },
  form: {
    background: "white",
    border: "1px solid #e5eded",
    borderRadius: "12px",
    padding: "22px",
    marginBottom: "22px",
  },
  formHeading: { marginTop: 0, color: "#263b3d" },
  formGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
    gap: "17px",
  },
  formActions: {
    display: "flex",
    justifyContent: "flex-end",
    gap: "10px",
    marginTop: "20px",
  },
  cancelButton: {
    padding: "11px 17px",
    border: "1px solid #dce5e5",
    borderRadius: "8px",
    background: "white",
    cursor: "pointer",
  },
  noResults: {
    textAlign: "center",
    color: "#829191",
    padding: "30px",
  },
  note: {
    color: "#9aa5a5",
    fontSize: "11px",
    textAlign: "center",
    marginTop: "25px",
  },
};
