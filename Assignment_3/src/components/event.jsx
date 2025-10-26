import React, { useState } from "react";

export default function EventList() {
  const [events, setEvents] = useState([]);
  const [filter, setFilter] = useState("");
  const [form, setForm] = useState({
    title: "",
    description: "",
    date: "",
    location: "",
  });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.title || !form.date) return alert("Title & Date are required");
    const newEvent = { ...form, id: Date.now() };
    setEvents((prev) => [...prev, newEvent].sort((a, b) => new Date(b.date) - new Date(a.date)));
    setForm({ title: "", description: "", date: "", location: "" });
  };

  const filteredEvents = events.filter(
    (ev) =>
      ev.title.toLowerCase().includes(filter.toLowerCase()) ||
      ev.description.toLowerCase().includes(filter.toLowerCase())
  );

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold">Event Listing Page</h2>
      <form onSubmit={handleSubmit} className="space-y-3 border p-4 rounded-lg shadow-md">
        <input type="text" name="title"
          placeholder="Event Title"
          value={form.title}
          onChange={handleChange}
          className="border p-2 w-full"
        />
        <textarea
          name="description"
          placeholder="Description"
          value={form.description}
          onChange={handleChange}
          className="border p-2 w-full"
        />
        <input
          type="datetime-local"
          name="date"
          value={form.date}
          onChange={handleChange}
          className="border p-2 w-full"
        />
        <input
          type="text"
          name="location"
          placeholder="Location"
          value={form.location}
          onChange={handleChange}
          className="border p-2 w-full"
        />
        <button type="submit" className="bg-purple-500 text-white p-2 rounded">
          Add Event
        </button>
      </form>

      <input
        type="text"
        placeholder="Search by title or description"
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
        className="border p-2 w-full"
      />

      <table className="w-full border-collapse border text-left">
        
        <tbody>
          {filteredEvents.map((ev) => (
            <tr key={ev.id}>
              <td className="border p-2">{ev.title}</td>
              <td className="border p-2">{ev.description}</td>
              <td className="border p-2">{new Date(ev.date).toLocaleString()}</td>
              <td className="border p-2">{ev.location}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
   );
}