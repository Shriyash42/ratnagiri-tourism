
import { useMemo, useState } from "react";

const initialRestaurants = [
  {
    id: 1,
    name: "Konkan Spice Restaurant",
    cuisine: "Malvani",
    location: "Ganpatipule, Ratnagiri",
    price: 350,
    rating: 4.5,
    image: "",
    openingHours: "9:00 AM – 10:00 PM",
    contact: "",
    status: "Active",
    description:
      "Enjoy authentic Malvani food and traditional Konkan flavours.",
  },
  {
    id: 2,
    name: "Sea Breeze Cafe",
    cuisine: "Multi-Cuisine",
    location: "Aare-Ware, Ratnagiri",
    price: 250,
    rating: 4.3,
    image: "",
    openingHours: "10:00 AM – 9:00 PM",
    contact: "",
    status: "Active",
    description:
      "A relaxing cafe offering refreshments and food near the coast.",
  },
  {
    id: 3,
    name: "Ratnagiri Fish House",
    cuisine: "Seafood",
    location: "Ratnagiri City",
    price: 450,
    rating: 4.6,
    image: "",
    openingHours: "11:00 AM – 10:30 PM",
    contact: "",
    status: "Active",
    description:
      "A seafood restaurant serving a variety of coastal specialities.",
  },
  {
    id: 4,
    name: "Mango Tree Family Restaurant",
    cuisine: "Indian",
    location: "Pawas, Ratnagiri",
    price: 300,
    rating: 4.1,
    image: "",
    openingHours: "8:00 AM – 9:30 PM",
    contact: "",
    status: "Inactive",
    description:
      "A family-friendly restaurant with traditional Indian meals.",
  },
];

const emptyForm = {
  name: "",
  cuisine: "Malvani",
  location: "",
  price: "",
  rating: "",
  image: "",
  openingHours: "",
  contact: "",
  status: "Active",
  description: "",
};

export default function RestaurantManagement() {
  const [restaurants, setRestaurants] = useState(initialRestaurants);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [search, setSearch] = useState("");
  const [cuisineFilter, setCuisineFilter] = useState("All Cuisines");
  const [statusFilter, setStatusFilter] = useState("All Statuses");

  const activeCount = restaurants.filter(
    (item) => item.status === "Active"
  ).length;

  const inactiveCount = restaurants.length - activeCount;

  const filteredRestaurants = useMemo(() => {
    return restaurants.filter((item) => {
      const matchesSearch = `${item.name} ${item.cuisine} ${item.location}`
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesCuisine =
        cuisineFilter === "All Cuisines" ||
        item.cuisine === cuisineFilter;

      const matchesStatus =
        statusFilter === "All Statuses" ||
        item.status === statusFilter;

      return matchesSearch && matchesCuisine && matchesStatus;
    });
  }, [restaurants, search, cuisineFilter, statusFilter]);

  const openAddForm = () => {
    setEditingId(null);
    setForm(emptyForm);
    setShowForm(true);
  };

  const openEditForm = (restaurant) => {
    setEditingId(restaurant.id);
    setForm({
      ...restaurant,
      price: String(restaurant.price),
      rating: String(restaurant.rating),
    });
    setShowForm(true);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name.trim() || !form.location.trim() || form.price === "") {
      alert("Please fill in the restaurant name, location and price.");
      return;
    }

    const price = Number(form.price);
    const rating = form.rating === "" ? 0 : Number(form.rating);

    if (!Number.isFinite(price) || price < 0) {
      alert("Please enter a valid price.");
      return;
    }

    if (!Number.isFinite(rating) || rating < 0 || rating > 5) {
      alert("Rating must be between 0 and 5.");
      return;
    }

    const restaurantData = {
      ...form,
      name: form.name.trim(),
      location: form.location.trim(),
      price,
      rating,
    };

    if (editingId !== null) {
      setRestaurants((current) =>
        current.map((item) =>
          item.id === editingId
            ? { ...item, ...restaurantData }
            : item
        )
      );
    } else {
      setRestaurants((current) => [
        ...current,
        { ...restaurantData, id: Date.now() },
      ]);
    }

    setShowForm(false);
    setEditingId(null);
    setForm(emptyForm);
  };

  const deleteRestaurant = (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this restaurant?"
    );

    if (confirmed) {
      setRestaurants((current) =>
        current.filter((item) => item.id !== id)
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
      color: "#78909a",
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
    field: {
      minWidth: 0,
    },
  };

  return (
    <div style={styles.page}>
      <div style={styles.stats}>
        <div style={styles.statCard}>
          <div style={styles.statLabel}>Total Restaurants</div>
          <div style={styles.statValue}>{restaurants.length}</div>
        </div>
        <div style={styles.statCard}>
          <div style={styles.statLabel}>Active Restaurants</div>
          <div style={styles.statValue}>{activeCount}</div>
        </div>
        <div style={styles.statCard}>
          <div style={styles.statLabel}>Inactive Restaurants</div>
          <div style={styles.statValue}>{inactiveCount}</div>
        </div>
      </div>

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
              Restaurants Management
            </h3>
            <p style={{ color: "#82969e", fontSize: "13px", marginBottom: 0 }}>
              Manage restaurants, cafes and local food places.
            </p>
          </div>

          <button style={styles.button} onClick={openAddForm}>
            + Add Restaurant
          </button>
        </div>

        <div style={styles.toolbar}>
          <input
            style={styles.input}
            placeholder="Search restaurant, cuisine or location..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <select
            style={styles.input}
            value={cuisineFilter}
            onChange={(e) => setCuisineFilter(e.target.value)}
          >
            <option>All Cuisines</option>
            {[...new Set(restaurants.map((item) => item.cuisine))].map(
              (cuisine) => (
                <option key={cuisine}>{cuisine}</option>
              )
            )}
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
          Showing {filteredRestaurants.length} of {restaurants.length} restaurants
        </p>
      </section>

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
                {editingId !== null ? "Edit Restaurant" : "Add New Restaurant"}
              </h3>
              <p style={{ color: "#82969e", fontSize: "13px" }}>
                Enter the restaurant details below.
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
              <div style={styles.field}>
                <label style={styles.label}>Restaurant Name *</label>
                <input
                  style={styles.input}
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="e.g. Konkan Spice Restaurant"
                  required
                />
              </div>

              <div style={styles.field}>
                <label style={styles.label}>Cuisine Type *</label>
                <select
                  style={styles.input}
                  name="cuisine"
                  value={form.cuisine}
                  onChange={handleChange}
                >
                  {[
                    "Malvani",
                    "Seafood",
                    "Indian",
                    "Multi-Cuisine",
                    "Chinese",
                    "Fast Food",
                    "Cafe",
                    "Other",
                  ].map((item) => (
                    <option key={item}>{item}</option>
                  ))}
                </select>
              </div>

              <div style={styles.field}>
                <label style={styles.label}>Location *</label>
                <input
                  style={styles.input}
                  name="location"
                  value={form.location}
                  onChange={handleChange}
                  placeholder="e.g. Ganpatipule, Ratnagiri"
                  required
                />
              </div>

              <div style={styles.field}>
                <label style={styles.label}>Average Price (₹) *</label>
                <input
                  style={styles.input}
                  type="number"
                  min="0"
                  name="price"
                  value={form.price}
                  onChange={handleChange}
                  placeholder="e.g. 350"
                  required
                />
              </div>

              <div style={styles.field}>
                <label style={styles.label}>Rating (0–5)</label>
                <input
                  style={styles.input}
                  type="number"
                  min="0"
                  max="5"
                  step="0.1"
                  name="rating"
                  value={form.rating}
                  onChange={handleChange}
                  placeholder="e.g. 4.5"
                />
              </div>

              <div style={styles.field}>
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

              <div style={styles.field}>
                <label style={styles.label}>Opening Hours</label>
                <input
                  style={styles.input}
                  name="openingHours"
                  value={form.openingHours}
                  onChange={handleChange}
                  placeholder="e.g. 9:00 AM – 10:00 PM"
                />
              </div>

              <div style={styles.field}>
                <label style={styles.label}>Contact Number</label>
                <input
                  style={styles.input}
                  name="contact"
                  value={form.contact}
                  onChange={handleChange}
                  placeholder="Restaurant contact number"
                />
              </div>
            </div>

            <div style={{ marginTop: "18px" }}>
              <label style={styles.label}>Restaurant Image URL</label>
              <input
                style={styles.input}
                name="image"
                value={form.image}
                onChange={handleChange}
                placeholder="https://example.com/restaurant-image.jpg"
              />
            </div>

            <div style={{ marginTop: "18px" }}>
              <label style={styles.label}>Description</label>
              <textarea
                style={{ ...styles.input, minHeight: "95px", resize: "vertical" }}
                name="description"
                value={form.description}
                onChange={handleChange}
                placeholder="Write a short restaurant description..."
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
                {editingId !== null ? "Save Changes" : "Add Restaurant"}
              </button>
            </div>
          </form>
        </section>
      )}

      {filteredRestaurants.length === 0 ? (
        <section style={{ ...styles.panel, textAlign: "center", padding: "45px 20px" }}>
          <div style={{ fontSize: "35px" }}>🍽️</div>
          <h3>No restaurants found</h3>
          <p style={{ color: "#82969e", fontSize: "13px" }}>
            Try changing your search or filters, or add a new restaurant.
          </p>
        </section>
      ) : (
        <div style={styles.grid}>
          {filteredRestaurants.map((restaurant) => (
            <article key={restaurant.id} style={styles.card}>
              {restaurant.image ? (
                <img
                  src={restaurant.image}
                  alt={restaurant.name}
                  style={styles.image}
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                  }}
                />
              ) : (
                <div style={styles.imagePlaceholder}>
                  <span style={{ fontSize: "25px" }}>🍽️</span>
                  Restaurant Image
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
                  <span style={styles.tag}>{restaurant.cuisine}</span>
                  <span
                    style={
                      restaurant.status === "Active"
                        ? styles.active
                        : styles.inactive
                    }
                  >
                    {restaurant.status}
                  </span>
                </div>

                <h3 style={{ fontSize: "16px", margin: "0 0 9px" }}>
                  {restaurant.name}
                </h3>

                <p style={{ color: "#82969e", fontSize: "12px", margin: "0 0 14px" }}>
                  📍 {restaurant.location}
                </p>

                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    borderTop: "1px solid #edf0f0",
                    paddingTop: "13px",
                    gap: "8px",
                  }}
                >
                  <span>
                    <strong>₹{restaurant.price}</strong>
                    <span style={{ color: "#82969e", fontSize: "12px" }}>
                      {" "} / person
                    </span>
                  </span>
                  <span style={{ color: "#c78321", fontSize: "12px" }}>
                    ★ {restaurant.rating.toFixed(1)}
                  </span>
                </div>

                {restaurant.openingHours && (
                  <p style={{ fontSize: "12px", color: "#607983", margin: "12px 0 5px" }}>
                    <strong>Hours:</strong> {restaurant.openingHours}
                  </p>
                )}

                {restaurant.contact && (
                  <p style={{ fontSize: "12px", color: "#607983", margin: "5px 0" }}>
                    <strong>Contact:</strong> {restaurant.contact}
                  </p>
                )}

                <p style={{ fontSize: "12px", color: "#78909a", lineHeight: 1.6 }}>
                  {restaurant.description || "No description added."}
                </p>

                <div style={{ display: "flex", gap: "9px", marginTop: "15px" }}>
                  <button
                    style={styles.secondaryButton}
                    onClick={() => openEditForm(restaurant)}
                  >
                    ✎ Edit
                  </button>
                  <button
                    style={styles.deleteButton}
                    onClick={() => deleteRestaurant(restaurant.id)}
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
        Note: Restaurant records currently use temporary sample data. Changes
        will reset when the page is refreshed. Database integration will be
        handled during the backend phase.
      </p>
    </div>
  );
}
