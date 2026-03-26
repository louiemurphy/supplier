import React, { useState, useEffect } from "react";
import moment from "moment-timezone";
import { Plus, Filter, Search } from "lucide-react";
import Sidebar from "./Sidebar";
import "./home.css";
import { Users, PlusCircle, Activity } from "lucide-react";

const Home = () => {
  const [suppliersData, setSuppliersData] = useState([]);
  const [filters, setFilters] = useState({
    product: "All Productions",
    classification: "All classifications",
    location: "All Locations",
  });

  const [searchTerm, setSearchTerm] = useState("");
  const [isFormVisible, setIsFormVisible] = useState(false);
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const [currentPage, setCurrentPage] = useState(1);

  // Dummy suppliers data
  const dummySuppliers = [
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
  ];

  // Fetch suppliers from the backend
  useEffect(() => {
    fetchSuppliers();
  }, []);

  const fetchSuppliers = async () => {
    try {
      const response = await fetch("https://back-1-85hu.onrender.com/api/suppliers");
      const data = await response.json();
      // Combine dummy data with real data
      setSuppliersData([...dummySuppliers, ...data]);
    } catch (error) {
      console.error("Error fetching suppliers:", error);
      // If API fails, just show dummy data
      setSuppliersData(dummySuppliers);
    }
  };

  const handleCreateClick = () => setIsFormVisible(true);
  const handleFormClose = () => setIsFormVisible(false);

  const handleFilterChange = (filterType, value) => {
    setFilters((prev) => ({
      ...prev,
      [filterType]: value,
    }));
  };

  const handleFormSubmit = async (event) => {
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

    try {
      const response = await fetch("https://back-1-85hu.onrender.com/api/suppliers", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newSupplier),
      });
      const data = await response.json();
      setSuppliersData([newSupplier, ...suppliersData]);
      setIsFormVisible(false);
      event.target.reset();
    } catch (error) {
      console.error("Error adding supplier:", error);
      // If API fails, still add to local state
      setSuppliersData([newSupplier, ...suppliersData]);
      setIsFormVisible(false);
      event.target.reset();
    }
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

  const startIndex = (currentPage - 1) * rowsPerPage;
  const endIndex = startIndex + rowsPerPage;
  const displayedData = filteredData.slice(startIndex, endIndex);

  const totalPages = Math.ceil(filteredData.length / rowsPerPage);

  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  const truncateText = (text, maxLength = 50) => {
    return text.length > maxLength ? `${text.substring(0, maxLength)}...` : text;
  };

  // Unique categories, classifications, and locations for filters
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
    "Mosquito Catcher" ,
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

  const classifications = [
    "All classifications",
    ...new Set(suppliersData.map((s) => s.classification)),
  ];
  const locations = [
    "All Locations",
    ...new Set([
      "Luzon",
      "Visayas",
      "Mindanao",
      "China",
      "Taiwan",
      "India",
      "U.S",
      "Hongkong",
      "South Korea",
      ...suppliersData.map((s) => s.location),
    ]),
  ];

  return (
    <div className="supplier-master-list-wrapper1">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <div className="supplier-content1">
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon total-icon">
              <Users className="w-8 h-8" />
            </div>
            <div className="stat-content">
              <h3>TOTAL SUPPLIERS</h3>
              <p>{suppliersData.length}</p>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon new-icon">
              <PlusCircle className="w-8 h-8" />
            </div>
            <div className="stat-content">
              <h3>NEW SUPPLIERS</h3>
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
        <div className="content-header">
  <div className="search-filters">
    {/* Search Box */}
    <div className="search-box">
      <Search className="search-icon" />
      <input
        type="text"
        placeholder="Search suppliers..."
        className="search-input"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />
    </div>

    {/* Filters and Add Supplier Button */}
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

      {/* Add Supplier Button */}
      <button className="create-button" onClick={handleCreateClick}>
        <Plus className="w-5 h-5" />
        <span>Add Supplier</span>
      </button>
    </div>

    {/* Pagination Controls */}
    <div className="pagination-controls">
      <select
        className="filter-select2"
        value={rowsPerPage}
        onChange={(e) => {
          setRowsPerPage(Number(e.target.value));
          setCurrentPage(1); // Reset to the first page when rows per page changes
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
          onClick={() => handlePageChange(currentPage - 1)}
          disabled={currentPage === 1}
        >
          &lt; {/* "<" symbol for Previous */}
        </button>
        <span>
          {currentPage} of {totalPages} {/* Display current page and total pages */}
        </span>
        <button
          onClick={() => handlePageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
        >
          &gt; {/* ">" symbol for Next */}
        </button>
      </div>
    </div>
  </div>
</div>

          {/* Table */}
          <div className="table-container">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Timestamp</th>
                  <th>Email</th>
                  <th>Category</th>
                  <th>Classification</th>
                  <th>Company Name</th>
                  <th>Address</th>
                  <th>Location</th>
                  <th>Account</th>
                  <th>Contact Person</th>
                  <th>Contact Number</th>
                  <th>Contact Email</th>
                  <th>Website</th>
                </tr>
              </thead>
              <tbody>
                {displayedData.map((supplier, index) => {
                  const formattedTimestamp = supplier.timestamp
                    ? new Date(supplier.timestamp).toLocaleString("en-US", {
                        timeZone: "Asia/Manila",
                        year: "numeric",
                        month: "2-digit",
                        day: "2-digit",
                        hour: "2-digit",
                        minute: "2-digit",
                        second: "2-digit",
                        hour12: true,
                      })
                    : "N/A";

                  return (
                    <tr key={supplier.id || index}>
                      <td>{formattedTimestamp}</td>
                      <td>{supplier.email || "N/A"}</td>
                      <td>{supplier.category || "N/A"}</td>
                      <td>
                        <span className={supplier.classification === "Import" ? "import-text" : "local-text"}>
                          {supplier.classification || "N/A"}
                        </span>
                      </td>
                      <td>{supplier.companyName || "N/A"}</td>
                      <td>{supplier.address || "N/A"}</td>
                      <td>{supplier.location || "N/A"}</td>
                      <td>{supplier.account || "N/A"}</td>
                      <td>{supplier.contactPerson || "N/A"}</td>
                      <td>{supplier.contactNumber || "N/A"}</td>
                      <td>{supplier.contactEmail || "N/A"}</td>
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
                  );
                })}
              </tbody>
            </table>

            <div className="records-display">
              Showing {startIndex + 1} to {Math.min(endIndex, filteredData.length)} of{" "}
              {filteredData.length} records
            </div>
          </div>
        </div>

        {/* Modal for Adding New Supplier */}
        {isFormVisible && (
          <div className="modal-backdrop">
            <div className="modal-container">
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
                          {categories.slice(0, 20).map((category, index) => (
                            <option key={index} value={category}>
                              {category}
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
                          {locations.map((location, index) => (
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
                        <input name="website" className="form-input" placeholder="https://example.com" />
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
                      Submit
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