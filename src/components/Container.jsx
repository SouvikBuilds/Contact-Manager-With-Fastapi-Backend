import React, { useState, useEffect } from "react";

const Container = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
  });
  const [contacts, setContacts] = useState([]);
  const [editId, setEditId] = useState(null);

  // Backend se contacts fetch karna
  async function fetchContactDetails() {
    try {
      const response = await fetch(
        "https://contact-manager-database-with-fastapi.onrender.com/contacts"
      );
      const data = await response.json();
      console.log("Fetched contacts:", data); // 👈 backend response check karne ke liye
      setContacts(data);
    } catch (error) {
      console.error("Failed to fetch contacts", error);
    }
  }

  useEffect(() => {
    fetchContactDetails();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "phone") {
      if (/^\d*$/.test(value)) {
        setFormData({ ...formData, [name]: value });
      }
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  // Save or Update
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editId) {
        // UPDATE request
        await fetch(
          `https://contact-manager-database-with-fastapi.onrender.com/contacts/${editId}`,
          {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(formData),
          }
        );
        alert("Contact updated successfully!");
        setEditId(null);
      } else {
        // CREATE request
        await fetch(
          "https://contact-manager-database-with-fastapi.onrender.com/contacts",
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(formData),
          }
        );
        alert("Contact saved successfully!");
      }

      fetchContactDetails();
      setFormData({ name: "", email: "", phone: "", address: "" });
    } catch (error) {
      console.error(error);
      alert("Failed to save contact!");
    }
  };

  // Delete contact
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this contact?"))
      return;

    try {
      await fetch(
        `https://contact-manager-database-with-fastapi.onrender.com/contacts/${id}`,
        { method: "DELETE" }
      );
      alert("Contact deleted!");
      fetchContactDetails();
    } catch (error) {
      console.error("Delete failed", error);
    }
  };

  // Edit contact
  const handleEdit = (contact) => {
    setFormData({
      name: contact.name,
      email: contact.email,
      phone: contact.phone,
      address: contact.address,
    });

    // yaha pe backend id handle karo
    setEditId(contact._id || contact.id);
  };

  const [searchQuery, setSearchQuery] = useState("");

  // search filter
  const filteredContacts = contacts.filter((c) =>
    c.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="bg-black w-[95vw] sm:w-[85vw] md:w-[75vw] lg:w-[70vw] xl:w-[60vw] rounded-lg shadow-lg p-4 sm:p-6 md:p-8 lg:p-10 mx-auto mt-[5%] flex flex-col gap-4 sm:gap-6 justify-center items-center">
      <h1 className="heading text-white text-center font-semibold text-xl sm:text-2xl md:text-3xl animate-bounce">
        Manage Your Contacts
      </h1>

      {/* Form */}
      <form
        onSubmit={handleSubmit}
        className="formGroup flex flex-col justify-center items-center gap-3 sm:gap-4 w-full"
      >
        {/* Name */}
        <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-3 mt-[10px] sm:mt-[20px] w-full max-w-md">
          <label
            htmlFor="inputName"
            className="text-white text-[16px] sm:text-[18px] md:text-[20px] font-semibold w-full sm:w-auto text-center sm:text-left"
          >
            Name:
          </label>
          <input
            type="text"
            name="name"
            id="inputName"
            value={formData.name}
            onChange={handleChange}
            className="w-full sm:w-[300px] md:w-[350px] lg:w-[400px] px-3 sm:px-4 md:px-5 py-2 rounded-lg shadow-lg bg-white border"
            required
          />
        </div>

        {/* Email */}
        <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-3 mt-[10px] sm:mt-[20px] w-full max-w-md">
          <label
            htmlFor="inputEmail"
            className="text-white text-[16px] sm:text-[18px] md:text-[20px] font-semibold w-full sm:w-auto text-center sm:text-left"
          >
            Email:
          </label>
          <input
            type="email"
            name="email"
            id="inputEmail"
            value={formData.email}
            onChange={handleChange}
            className="w-full sm:w-[300px] md:w-[350px] lg:w-[400px] px-3 sm:px-4 md:px-5 py-2 rounded-lg shadow-lg bg-white border"
            required
          />
        </div>

        {/* Phone */}
        <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-3 mt-[10px] sm:mt-[20px] w-full max-w-md">
          <label
            htmlFor="inputPhone"
            className="text-white text-[16px] sm:text-[18px] md:text-[20px] font-semibold w-full sm:w-auto text-center sm:text-left"
          >
            Phone:
          </label>
          <input
            type="text"
            name="phone"
            id="inputPhone"
            value={formData.phone}
            onChange={handleChange}
            maxLength="10"
            className="w-full sm:w-[300px] md:w-[350px] lg:w-[400px] px-3 sm:px-4 md:px-5 py-2 rounded-lg shadow-lg bg-white border"
            required
          />
        </div>

        {/* Address */}
        <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-3 mt-[10px] sm:mt-[20px] w-full max-w-md">
          <label
            htmlFor="inputAddress"
            className="text-white text-[16px] sm:text-[18px] md:text-[20px] font-semibold w-full sm:w-auto text-center sm:text-left"
          >
            Address:
          </label>
          <input
            type="text"
            name="address"
            id="inputAddress"
            value={formData.address}
            onChange={handleChange}
            className="w-full sm:w-[300px] md:w-[350px] lg:w-[400px] px-3 sm:px-4 md:px-5 py-2 rounded-lg shadow-lg bg-white border"
            required
          />
        </div>

        {/* Button */}
        <div className="buttonSection mt-3 sm:mt-4">
          <button
            type="submit"
            className="px-4 sm:px-5 py-2 rounded-lg shadow-lg text-white bg-red-400 active:bg-red-600 duration-300 cursor-pointer text-sm sm:text-base"
          >
            {editId ? "Update Contact" : "Save Contact"}
          </button>
        </div>
      </form>

      {/* Contacts Table */}
      <div className="w-full mt-6 sm:mt-8 md:mt-10 overflow-x-auto">
        <table className="w-full text-white border border-gray-500 rounded-lg shadow-lg overflow-hidden min-w-[600px]">
          <thead className="bg-gray-800 text-left">
            <tr>
              <th className="py-2 sm:py-3 px-2 sm:px-4 border-b border-gray-600 text-sm sm:text-base">
                Name
              </th>
              <th className="py-2 sm:py-3 px-2 sm:px-4 border-b border-gray-600 text-sm sm:text-base">
                Email
              </th>
              <th className="py-2 sm:py-3 px-2 sm:px-4 border-b border-gray-600 text-sm sm:text-base">
                Phone
              </th>
              <th className="py-2 sm:py-3 px-2 sm:px-4 border-b border-gray-600 text-sm sm:text-base">
                Address
              </th>
              <th className="py-2 sm:py-3 px-2 sm:px-4 border-b border-gray-600 text-sm sm:text-base">
                Action
              </th>
            </tr>
          </thead>
          <tbody>
            {contacts.map((c, index) => (
              <tr
                key={c._id || c.id || index}
                className="hover:bg-gray-700 transition"
              >
                <td className="py-2 px-2 sm:px-4 border-b border-gray-600 text-sm sm:text-base break-words">
                  {c.name}
                </td>
                <td className="py-2 px-2 sm:px-4 border-b border-gray-600 text-sm sm:text-base break-words">
                  {c.email}
                </td>
                <td className="py-2 px-2 sm:px-4 border-b border-gray-600 text-sm sm:text-base">
                  {c.phone}
                </td>
                <td className="py-2 px-2 sm:px-4 border-b border-gray-600 text-sm sm:text-base break-words">
                  {c.address}
                </td>
                <td className="py-2 px-2 sm:px-4 border-b border-gray-600">
                  <div className="flex flex-col sm:flex-row gap-1 sm:gap-2">
                    <button
                      onClick={() => handleEdit(c)}
                      className="px-2 sm:px-3 py-1 bg-blue-500 rounded text-xs sm:text-sm"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(c._id || c.id)}
                      className="px-2 sm:px-3 py-1 bg-red-500 rounded text-xs sm:text-sm"
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Container;
