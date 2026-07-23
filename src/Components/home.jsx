import React, { useState } from "react";
import moment from "moment-timezone";
import { Plus, Search, Users, PlusCircle, Inbox, Globe } from "lucide-react";
import Sidebar from "./Sidebar";
import "./home.css";

const Home = () => {
  const [suppliersData, setSuppliersData] = useState([
    {
      id: 1,
      timestamp: "2024-03-15T08:30:00.000Z",
      email: "solarph@gmail.com",
      category: "Solar Panels",
      classification: "Import",
      companyName: "Solar Philippines Inc.",
      address: "123 Solar Street, Makati City",
      location: "Luzon",
      account: "Whatsapp",
      contactPerson: "Juan Dela Cruz",
      contactNumber: "+63 912 345 6789",
      contactEmail: "juan.delacruz@solarph.com",
      website: "https://solarphilippines.com"
    },
    {
      id: 2,
      timestamp: "2024-03-10T14:20:00.000Z",
      email: "invertertech@gmail.com",
      category: "Inverters",
      classification: "Local",
      companyName: "Inverter Technologies Corp",
      address: "45 Tech Park, Cebu City",
      location: "Visayas",
      account: "Messenger",
      contactPerson: "Maria Santos",
      contactNumber: "+63 923 456 7890",
      contactEmail: "maria.santos@invertertech.com",
      website: "https://invertertech.com.ph"
    },
    {
      id: 3,
      timestamp: "2024-03-05T10:15:00.000Z",
      email: "batterysupply@gmail.com",
      category: "Batteries",
      classification: "Import",
      companyName: "Battery Supply Co.",
      address: "789 Power Street, Davao City",
      location: "Mindanao",
      account: "Viber",
      contactPerson: "Pedro Reyes",
      contactNumber: "+63 934 567 8901",
      contactEmail: "pedro.reyes@batterysupply.com",
      website: "https://batterysupply.ph"
    },
    {
      id: 4,
      timestamp: "2024-02-28T09:45:00.000Z",
      email: "mountingsolutions@gmail.com",
      category: "Mounting Structures",
      classification: "Local",
      companyName: "Mounting Solutions PH",
      address: "234 Industrial Ave, Bulacan",
      location: "Luzon",
      account: "Wechat",
      contactPerson: "Anna Rodriguez",
      contactNumber: "+63 945 678 9012",
      contactEmail: "anna@mountingsolutions.ph",
      website: "https://mountingsolutions.com.ph"
    },
    {
      id: 5,
      timestamp: "2024-02-20T13:30:00.000Z",
      email: "cablesupplier@gmail.com",
      category: "Solar Cables",
      classification: "Import",
      companyName: "Cable Master Enterprises",
      address: "567 Electrical Road, Pasig City",
      location: "Luzon",
      account: "Telegram",
      contactPerson: "Roberto Gomez",
      contactNumber: "+63 956 789 0123",
      contactEmail: "roberto@cablemaster.com",
      website: "https://cablemaster.com.ph"
    }
  ]);

  const [filters, setFilters] = useState({
    product: "All Productions",
    classification: "All classifications",
    location: "All Locations",
  });

  const [searchTerm, setSearchTerm] = useState("");
  const [isFormVisible, setIsFormVisible] = useState(false);
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const [currentPage, setCurrentPage] = useState(1);

  const handleCreateClick = () => setIsFormVisible(true);
  const handleFormClose = () => setIsFormVisible(false);

  // FIX: reset to page 1 whenever a filter changes
  const handleFilterChange = (filterType, value) => {
    setFilters((prev) => ({
      ...prev,
      [filterType]: value,
    }));
    setCurrentPage(1);
  };

  // FIX: reset to page 1 whenever the search changes
  const handleSearchChange = (value) => {
    setSearchTerm(value);
    setCurrentPage(1);
  };

  const handleFormSubmit = (event) => {
    event.preventDefault();
    const formData = new FormData(event.target);
    let website = formData.get("website") || "N/A";
    if (website !== "N/A" && !website.startsWith("http://") && !website.startsWith("https://")) {
      website = `https://${website}`;
    }

    const newSupplier = {
      id: Date.now(),
      timestamp: new Date().toISOString(),
      email: formData.get("email") || "N/A",
      category: formData.get("category") || "N/A",
      classification: formData.get("classification") || "N/A",
      companyName: formData.get("companyName") || "N/A",
      address: formData.get("address") || "N/A",
      location: formData.get("location") || "N/A",
      account: formData.get("account") || "N/A",
      contactPerson: formData.get("contactPerson") || "N/A",
      contactNumber: formData.get("contactNumber") || "N/A",
      contactEmail: formData.get("contactEmail") || "N/A",
      website: website,
    };

    setSuppliersData([newSupplier, ...suppliersData]);
    setIsFormVisible(false);
    setCurrentPage(1);
    event.target.reset();
  };

  const filteredData = suppliersData.filter((supplier) => {
    const matchesSearchTerm = Object.values(supplier).some((value) =>
      value?.toString().toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
      matchesSearchTerm &&
      (filters.product === "All Productions" || supplier.category === filters.product) &&
      (filters.classification === "All classifications" ||
        supplier.classification === filters.classification) &&
      (filters.location === "All Locations" || supplier.location === filters.location)
    );
  });

  // FIX: totalPages can never be 0 anymore ("1 of 0" bug + next-button bug)
  const totalPages = Math.max(1, Math.ceil(filteredData.length / rowsPerPage));
  const safePage = Math.min(currentPage, totalPages);
  const startIndex = (safePage - 1) * rowsPerPage;
  const endIndex = startIndex + rowsPerPage;
  const displayedData = filteredData.slice(startIndex, endIndex);

  const handlePageChange = (page) => {
    if (page >= 1 && page <= totalPages) setCurrentPage(page);
  };

  const truncateText = (text, maxLength = 50) => {
    return text && text.length > maxLength ? `${text.substring(0, maxLength)}...` : text;
  };

  const formatTimestamp = (timestamp) =>
    timestamp
      ? new Date(timestamp).toLocaleString("en-US", {
          timeZone: "Asia/Manila",
          year: "numeric",
          month: "2-digit",
          day: "2-digit",
          hour: "2-digit",
          minute: "2-digit",
          hour12: true,
        })
      : "N/A";

  const categories = [
    "All Productions",
    "Solar Panels",
    "Inverters",
    "Mounting Structures",
    "Batteries",
    "Solar Cables",
    "AC Cables",
    "Circuit Breakers",
    "Distribution Boxes",
    "Diesel Generator",
    "Transformer",
    "Trader - Multiple Solar Products",
    "Trader - Multiple Electrical Products",
    "3D Printer",
    "Silo",
    "Air Purifier",
    "Automatic Gate Opener",
    "Drilling Machine",
    "Garage & Door Remote Controller",
    "Dam Easy Door Barrier",
    "Home Alarm Systems",
    "Power Bank",
    "Smart Devices",
    "Fire Alarm System",
    "Portable Hand Wash Station",
    "USB",
    "Pool LED Light",
    "LED Lights",
    "USB Flash Drive, Phone Charger Cable, Wireless Charger, Earbuds, Drinkware, Cutlery",
    "Weather Station, Wind Speed Sensor, Wind Direction Sensor, Air Temperature Humidity Sensor, Solar Radiation Sensor, Liquid Sensor, Soil Sensor, Water Quality Sensor",
    "Vacuum Cleaner",
    "Coxial Cable, LAN Cable, CCTV Cable (Siamese cable), Security Cable, Alarm Cable, Fire Alarm Cable, Telephone Cable, Speaker Cable, Combo Cable, Control Cable",
    "DTH Drilling Rig, Water Well Drilling Rig, Drilling Bits, Drilling Rod, Mud Pump, Screw Air Compressor, Air Compressor for Drilling Rig, Mining Air Compressor, Piston Air Compressor, Oil Free Air Compressor",
    "Handheld Megaphone, Drone Megaphone, IR Extender, Aroma Diffuser",
    "UVC Devices",
    "Smart Data Logger",
    "Solar Freezer",
    "ICT Products",
    "Digital Door Lock",
    "Festoon Light (Decorative Lights)",
    "Foldable Container House, Portable Container Toilet",
    "UTP Cables and Others",
    "Warehouse Racks",
    "Metal Drilling Machine",
    "Steel Pool",
    "Wires (THHN)",
    "AVR",
    "Terminal Lugs",
    "Steel Pipes",
    "HDPE Pipes",
    "Wide Flange",
    "Laptop",
    "Transformer, Steel Poles, Diesel Generator, Wires (THHN), AVR, Solar Streetlights, Circuit Breaker, Terminal Lugs, Lead Acid Battery",
    "Transformer, Diesel Generator, Wires (THHN), AVR, Solar Streetlights, Circuit Breaker, Lead Acid Battery",
    "Transformer, Steel Poles, Diesel Generator, Wires (THHN), Circuit Breaker, Terminal Lugs",
    "AVR, Circuit Breaker",
    "Transformer, Steel Poles, Diesel Generator, Wires (THHN), Laptop, AVR, Solar Streetlights, Circuit Breaker, Terminal Lugs, Lead Acid Battery",
    "Sugarcane Machine",
    "Coxial Cable, UTP Cable, Fiber Optic Cable, Alarm Cable",
    "Metal Cutting Machine",
    "Water Pump",
    "LED Display",
    "SMART LED Bulb",
    "SMART Plug",
    "Mobile Trailer",
    "Trucks and Equipment",
    "Steel Structure",
    "Biogas",
    "Floating Solar",
    "Hydroponics",
    "Electric Vehicle",
    "Electrical Equipments",
    "Computer Peripherals and Equipments",
    "Fire Detection and Alarm System",
    "CCTV Equipments",
    "Audio Visual Solutions",
    "Biometric and Door Access Solutions",
    "Security and Technology Solutions Inc.",
    "Networking Devices",
    "IoT products",
    "Multimeter",
    "Power tools",
    "Energy Storage System",
    "Power stations",
    "Generator Sets",
    "Lithium Ion Battery",
    "Furnitures and household equipments",
    "Solar Street Lights",
    "Solar Powered Equipments",
    "EV charger",
    "ForkLift",
    "Septic Tank",
    "Wheel Chair",
    "Vien Finder",
    "Parma Ref",
    "Ice Machine",
    "PreCast Concrete Wall Machine",
    "Knapsack",
    "Agricultural Products",
    "Mosquito Catcher",
    "Drone",
    "Feather Flucker",
    "Actuator Valve",
    "Illuminated Dog Vest",
    "HDPE Geocell",
    "Arrester",
    "HDMI Matrix",
    "Elevator",
    "Cyclone Wire",
    "Ice cube Maker",
    "Eltric Muffle Furnance",
    "Aircon",
    "Garden GlOVES",
    "Chainsaw",
    "Cutter",
    "Solar Powered 4G Network Camera Kit",
    "Thermal Binding Machine",
    "Clamp Meter",
    "Multi-span Greenhouse",
    "Bio-Digester",
    "Pool Decker",
    "GPS Total Station",
    "Sensor Faucet",
    "Locomotive Airbag Vest",
    "Stacking Pot",
    "Electric portable Kettle",
    "Wall",
    "Fence",
    "Solar Powered Cold",
    "Storage Facility",
    "Megger Insulation",
    "Tester, Phase Sequence",
    "Meter",
    "Ultra Low Freezer",
    "Portable Container ",
    "Toilet",
    "Solar Power Exhaust Fan ",
    "Led Screen TV",
    "Hydro",
    "Laser Engraving Machine",
    "Charge Controller",
    "Bicycle",
    "Motorcycle",
    "Car",
    "Prefrabricated House",
    "Fuel Dispenser",
    "UPS",
    "Real-Time Kinematic",
    "Electric-Diesel Fire Pump",
    "Solar Radar Speed Limit",
    "Electric Motor Engine",
    "Visibility Rubber Speed Bump",
    "AC Powered Mast Light",
    "Film Smart Glass",
    "Solar Insect Trap",
    "Solar Thin Film",
    "GI Tubing",
    "Solar Roof Tile",
    "Wind Turbine",
    "Book Binding Machine",
    "Phase Converter",
    "Glow in the Dark Road Marking",
    "Horn Speaker",
    "Water treatment machine",
    "Solar Gate Barrier",
    "Ground Rod Driving Machine",
    "Tote Bag"
  ];

  const classifications = ["All classifications", "Import", "Local"];

  const locations = [
    "All Locations",
    "Luzon",
    "Visayas",
    "Mindanao",
    "China",
    "Taiwan",
    "India",
    "U.S",
    "Hongkong",
    "South Korea"
  ];

  return (
    <div className="supplier-master-list-wrapper1">
      <Sidebar />

      <div className="supplier-content1">
        {/* Stats */}
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon total-icon">
              <Users size={28} />
            </div>
            <div className="stat-content">
              <h3>Total Suppliers</h3>
              <p>{suppliersData.length}</p>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon new-icon">
              <PlusCircle size={28} />
            </div>
            <div className="stat-content">
              <h3>New Suppliers (30 Days)</h3>
              <p>
                {
                  suppliersData.filter((supplier) =>
                    moment(supplier.timestamp).isAfter(moment().subtract(30, "days"))
                  ).length
                }
              </p>
            </div>
          </div>
        </div>

        <div className="main-content">
          {/* Header: search + filters */}
          <div className="content-header">
            <div className="search-filters">
              <div className="search-box">
                <Search className="search-icon" />
                <input
                  type="text"
                  placeholder="Search suppliers..."
                  className="search-input"
                  value={searchTerm}
                  onChange={(e) => handleSearchChange(e.target.value)}
                />
              </div>

              <div className="filters-group">
                <select
                  className="filter-select"
                  value={filters.product}
                  onChange={(e) => handleFilterChange("product", e.target.value)}
                >
                  {categories.map((category, index) => (
                    <option key={index} value={category}>
                      {truncateText(category)}
                    </option>
                  ))}
                </select>

                <select
                  className="filter-select"
                  value={filters.classification}
                  onChange={(e) => handleFilterChange("classification", e.target.value)}
                >
                  {classifications.map((classification, index) => (
                    <option key={index} value={classification}>
                      {classification}
                    </option>
                  ))}
                </select>

                <select
                  className="filter-select"
                  value={filters.location}
                  onChange={(e) => handleFilterChange("location", e.target.value)}
                >
                  {locations.map((location, index) => (
                    <option key={index} value={location}>
                      {location}
                    </option>
                  ))}
                </select>

                <button className="create-button" onClick={handleCreateClick}>
                  <Plus size={18} />
                  <span>Add Supplier</span>
                </button>
              </div>

              <div className="pagination-controls">
                <select
                  className="filter-select2"
                  value={rowsPerPage}
                  onChange={(e) => {
                    setRowsPerPage(Number(e.target.value));
                    setCurrentPage(1);
                  }}
                >
                  <option value={5}>Show 5</option>
                  <option value={10}>Show 10</option>
                  <option value={20}>Show 20</option>
                  <option value={50}>Show 50</option>
                  <option value={100}>Show 100</option>
                  <option value={1000}>Show 1000</option>
                </select>

                <div className="pagination-buttons">
                  <button
                    onClick={() => handlePageChange(safePage - 1)}
                    disabled={safePage === 1}
                  >
                    &lt;
                  </button>
                  <span>
                    {safePage} of {totalPages}
                  </span>
                  <button
                    onClick={() => handlePageChange(safePage + 1)}
                    disabled={safePage === totalPages}
                  >
                    &gt;
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Desktop / tablet table */}
          <div className="table-container">
            {filteredData.length === 0 ? (
              <div className="empty-state">
                <Inbox size={48} />
                <p>No suppliers match your search. Try changing the filters or add a new supplier.</p>
              </div>
            ) : (
              <>
                <table className="data-table">
                  <thead>
                    <tr>
                      <th>Date Added</th>
                      <th>Company</th>
                      <th>Category</th>
                      <th>Contact</th>
                      <th>Account</th>
                      <th>Website</th>
                    </tr>
                  </thead>
                  <tbody>
                    {displayedData.map((supplier, index) => (
                      <tr key={supplier.id || index}>
                        <td className="cell-date">{formatTimestamp(supplier.timestamp)}</td>
                        <td>
                          <span className="cell-main">{supplier.companyName || "N/A"}</span>
                          <span className="cell-sub">{supplier.address || "N/A"}</span>
                          <span className="cell-sub">{supplier.location || "N/A"}</span>
                        </td>
                        <td title={supplier.category || ""}>
                          <span className="cell-text">
                            {truncateText(supplier.category, 40) || "N/A"}
                          </span>
                          <span
                            className={
                              supplier.classification === "Import"
                                ? "import-text"
                                : "local-text"
                            }
                          >
                            {supplier.classification || "N/A"}
                          </span>
                        </td>
                        <td>
                          <span className="cell-main">{supplier.contactPerson || "N/A"}</span>
                          <span className="cell-sub">{supplier.contactNumber || "N/A"}</span>
                          <span className="cell-sub cell-email">
                            {supplier.contactEmail || "N/A"}
                          </span>
                        </td>
                        <td>
                          <span className="cell-text">{supplier.account || "N/A"}</span>
                          <span className="cell-sub cell-email">{supplier.email || "N/A"}</span>
                        </td>
                        <td>
                          {supplier.website && supplier.website !== "N/A" ? (
                            <a
                              href={supplier.website}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="website-link"
                            >
                              Visit Site
                            </a>
                          ) : (
                            "N/A"
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>

                {/* Mobile card view (shown < 768px via CSS) */}
                <div className="card-list">
                  {displayedData.map((supplier, index) => (
                    <div className="supplier-card" key={supplier.id || index}>
                      <div className="supplier-card-top">
                        <div>
                          <h4>{supplier.companyName || "N/A"}</h4>
                          <span className="supplier-card-category">
                            {truncateText(supplier.category, 40) || "N/A"}
                          </span>
                        </div>
                        <span
                          className={
                            supplier.classification === "Import"
                              ? "import-text"
                              : "local-text"
                          }
                        >
                          {supplier.classification || "N/A"}
                        </span>
                      </div>

                      <div className="supplier-card-grid">
                        <div>
                          <span className="card-label">Contact</span>
                          <span className="card-value">{supplier.contactPerson || "N/A"}</span>
                        </div>
                        <div>
                          <span className="card-label">Number</span>
                          <span className="card-value">{supplier.contactNumber || "N/A"}</span>
                        </div>
                        <div>
                          <span className="card-label">Location</span>
                          <span className="card-value">{supplier.location || "N/A"}</span>
                        </div>
                        <div>
                          <span className="card-label">Account</span>
                          <span className="card-value">{supplier.account || "N/A"}</span>
                        </div>
                        <div className="card-full">
                          <span className="card-label">Email</span>
                          <span className="card-value">{supplier.contactEmail || supplier.email || "N/A"}</span>
                        </div>
                        <div className="card-full">
                          <span className="card-label">Address</span>
                          <span className="card-value">{supplier.address || "N/A"}</span>
                        </div>
                      </div>

                      <div className="supplier-card-footer">
                        <span className="card-timestamp">{formatTimestamp(supplier.timestamp)}</span>
                        {supplier.website && supplier.website !== "N/A" && (
                          <a
                            href={supplier.website}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="website-link"
                          >
                            <Globe size={14} /> Visit Site
                          </a>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}

            {filteredData.length > 0 && (
              <div className="records-display">
                Showing {startIndex + 1} to {Math.min(endIndex, filteredData.length)} of{" "}
                {filteredData.length} records
              </div>
            )}
          </div>
        </div>

        {/* Add Supplier Modal */}
        {isFormVisible && (
          <div className="modal-backdrop" onClick={handleFormClose}>
            <div className="modal-container" onClick={(e) => e.stopPropagation()}>
              <div className="modal-content">
                <div className="modal-header">
                  <h3>Create New Supplier</h3>
                  <button
                    className="modal-close-button"
                    onClick={handleFormClose}
                    aria-label="Close"
                  >
                    ×
                  </button>
                </div>
                <form onSubmit={handleFormSubmit}>
                  <div className="modal-body">
                    <div className="form-grid">
                      <div className="form-group">
                        <label>Email:</label>
                        <input type="email" name="email" className="form-input" />
                      </div>
                      <div className="form-group">
                        <label>Classification:</label>
                        <select name="classification" className="form-input">
                          <option value="">Select Classification</option>
                          <option value="Import">Import</option>
                          <option value="Local">Local</option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label>Category:</label>
                        <select name="category" className="form-input">
                          <option value="">Select Category</option>
                          {categories.slice(1).map((category, index) => (
                            <option key={index} value={category}>
                              {truncateText(category, 60)}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div className="form-group">
                        <label>Company Name:</label>
                        <input type="text" name="companyName" className="form-input" />
                      </div>
                      <div className="form-group">
                        <label>Address:</label>
                        <textarea name="address" className="form-input"></textarea>
                      </div>
                      <div className="form-group">
                        <label>Location:</label>
                        <select name="location" className="form-input">
                          <option value="">Select Location</option>
                          {locations.slice(1).map((location, index) => (
                            <option key={index} value={location}>
                              {location}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div className="form-group">
                        <label>Account:</label>
                        <select name="account" className="form-input">
                          <option value="">Select Account</option>
                          <option value="Wechat">Wechat</option>
                          <option value="Whatsapp">Whatsapp</option>
                          <option value="Messenger">Messenger</option>
                          <option value="Viber">Viber</option>
                          <option value="Cellphone">Cellphone</option>
                          <option value="Telegram">Telegram</option>
                          <option value="Skype">Skype</option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label>Contact Person:</label>
                        <input type="text" name="contactPerson" className="form-input" />
                      </div>
                      <div className="form-group">
                        <label>Contact Number:</label>
                        <input type="text" name="contactNumber" className="form-input" />
                      </div>
                      <div className="form-group">
                        <label>Contact Email:</label>
                        <input type="email" name="contactEmail" className="form-input" />
                      </div>
                      <div className="form-group">
                        <label>Website:</label>
                        <input
                          name="website"
                          className="form-input"
                          placeholder="https://example.com"
                        />
                      </div>
                    </div>
                  </div>
                  <div className="modal-footer">
                    <button
                      type="button"
                      onClick={handleFormClose}
                      className="button-secondary"
                    >
                      Cancel
                    </button>
                    <button type="submit" className="button-primary">
                      Save Supplier
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Home;
