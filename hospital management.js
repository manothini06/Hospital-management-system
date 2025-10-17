import React, { useState } from 'react';
import { Calendar, Users, Stethoscope, DollarSign, Pill, TestTube, UserCog, LayoutDashboard, Activity, Droplet, LogOut, Menu, X, Plus, Edit, Trash2, Search, XCircle, Save } from 'lucide-react';

const HospitalManagementSystem = () => {
  const [activeModule, setActiveModule] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [modalMode, setModalMode] = useState('add');
  const [currentRecord, setCurrentRecord] = useState(null);
  const [formData, setFormData] = useState({});
  
  const [patients, setPatients] = useState([
    { id: 1, name: 'John Doe', age: 45, gender: 'Male', contact: '123-456-7890', bloodGroup: 'O+', admissionDate: '2025-10-10', status: 'Admitted' },
    { id: 2, name: 'Jane Smith', age: 32, gender: 'Female', contact: '098-765-4321', bloodGroup: 'A+', admissionDate: '2025-10-12', status: 'Outpatient' }
  ]);
  
  const [doctors, setDoctors] = useState([
    { id: 1, name: 'Dr. Sarah Wilson', specialization: 'Cardiology', contact: '555-0101', experience: '15 years', status: 'Available' },
    { id: 2, name: 'Dr. Michael Chen', specialization: 'Neurology', contact: '555-0102', experience: '12 years', status: 'Busy' }
  ]);
  
  const [appointments, setAppointments] = useState([
    { id: 1, patientName: 'John Doe', doctorName: 'Dr. Sarah Wilson', date: '2025-10-17', time: '10:00 AM', type: 'Consultation', status: 'Scheduled' },
    { id: 2, patientName: 'Jane Smith', doctorName: 'Dr. Michael Chen', date: '2025-10-18', time: '2:00 PM', type: 'Follow-up', status: 'Confirmed' }
  ]);
  
  const [bills, setBills] = useState([
    { id: 1, patientName: 'John Doe', date: '2025-10-15', amount: 5000, services: 'Consultation, Lab Tests', status: 'Paid' },
    { id: 2, patientName: 'Jane Smith', date: '2025-10-14', amount: 3500, services: 'X-Ray, Consultation', status: 'Pending' }
  ]);
  
  const [pharmacy, setPharmacy] = useState([
    { id: 1, medicine: 'Paracetamol', stock: 500, price: 5, expiryDate: '2026-12-31', supplier: 'PharmaCorp' },
    { id: 2, medicine: 'Amoxicillin', stock: 200, price: 15, expiryDate: '2026-08-15', supplier: 'MediSupply' }
  ]);
  
  const [labTests, setLabTests] = useState([
    { id: 1, patientName: 'John Doe', testName: 'Blood Test', date: '2025-10-15', status: 'Completed', result: 'Normal' },
    { id: 2, patientName: 'Jane Smith', testName: 'X-Ray', date: '2025-10-14', status: 'Pending', result: '-' }
  ]);
  
  const [staff, setStaff] = useState([
    { id: 1, name: 'Emily Johnson', role: 'Nurse', department: 'Emergency', shift: 'Day', contact: '555-0201' },
    { id: 2, name: 'Robert Brown', role: 'Technician', department: 'Laboratory', shift: 'Night', contact: '555-0202' }
  ]);
  
  const [equipment, setEquipment] = useState([
    { id: 1, name: 'MRI Machine', serialNo: 'MRI-2023-001', status: 'Operational', lastMaintenance: '2025-09-15', nextMaintenance: '2025-12-15' },
    { id: 2, name: 'Ventilator', serialNo: 'VENT-2024-015', status: 'Under Maintenance', lastMaintenance: '2025-10-10', nextMaintenance: '2025-11-10' }
  ]);
  
  const [bloodBank, setBloodBank] = useState([
    { id: 1, bloodGroup: 'O+', units: 45, donor: 'Anonymous', collectionDate: '2025-10-10', expiryDate: '2025-11-10' },
    { id: 2, bloodGroup: 'A+', units: 32, donor: 'Anonymous', collectionDate: '2025-10-12', expiryDate: '2025-11-12' }
  ]);

  const modules = [
    { id: 'dashboard', name: 'Dashboard', icon: LayoutDashboard },
    { id: 'patients', name: 'Patients', icon: Users },
    { id: 'doctors', name: 'Doctors', icon: Stethoscope },
    { id: 'appointments', name: 'Appointments', icon: Calendar },
    { id: 'billing', name: 'Billing', icon: DollarSign },
    { id: 'pharmacy', name: 'Pharmacy', icon: Pill },
    { id: 'laboratory', name: 'Laboratory', icon: TestTube },
    { id: 'staff', name: 'Staff', icon: UserCog },
    { id: 'equipment', name: 'Equipment', icon: Activity },
    { id: 'bloodbank', name: 'Blood Bank', icon: Droplet }
  ];

  const formConfigs = {
    patients: [
      { name: 'name', label: 'Full Name', type: 'text', required: true },
      { name: 'age', label: 'Age', type: 'number', required: true },
      { name: 'gender', label: 'Gender', type: 'select', options: ['Male', 'Female', 'Other'], required: true },
      { name: 'contact', label: 'Contact Number', type: 'tel', required: true },
      { name: 'bloodGroup', label: 'Blood Group', type: 'select', options: ['A+', 'A-', 'B+', 'B-', 'O+', 'O-', 'AB+', 'AB-'], required: true },
      { name: 'admissionDate', label: 'Admission Date', type: 'date', required: true },
      { name: 'status', label: 'Status', type: 'select', options: ['Admitted', 'Outpatient', 'Discharged'], required: true }
    ],
    doctors: [
      { name: 'name', label: 'Doctor Name', type: 'text', required: true },
      { name: 'specialization', label: 'Specialization', type: 'text', required: true },
      { name: 'contact', label: 'Contact Number', type: 'tel', required: true },
      { name: 'experience', label: 'Experience', type: 'text', required: true },
      { name: 'status', label: 'Status', type: 'select', options: ['Available', 'Busy', 'On Leave'], required: true }
    ],
    appointments: [
      { name: 'patientName', label: 'Patient Name', type: 'text', required: true },
      { name: 'doctorName', label: 'Doctor Name', type: 'text', required: true },
      { name: 'date', label: 'Appointment Date', type: 'date', required: true },
      { name: 'time', label: 'Time', type: 'time', required: true },
      { name: 'type', label: 'Appointment Type', type: 'select', options: ['Consultation', 'Follow-up', 'Emergency', 'Surgery'], required: true },
      { name: 'status', label: 'Status', type: 'select', options: ['Scheduled', 'Confirmed', 'Completed', 'Cancelled'], required: true }
    ],
    billing: [
      { name: 'patientName', label: 'Patient Name', type: 'text', required: true },
      { name: 'date', label: 'Bill Date', type: 'date', required: true },
      { name: 'amount', label: 'Amount', type: 'number', required: true },
      { name: 'services', label: 'Services', type: 'text', required: true },
      { name: 'status', label: 'Payment Status', type: 'select', options: ['Paid', 'Pending', 'Partial'], required: true }
    ],
    pharmacy: [
      { name: 'medicine', label: 'Medicine Name', type: 'text', required: true },
      { name: 'stock', label: 'Stock Quantity', type: 'number', required: true },
      { name: 'price', label: 'Price', type: 'number', required: true },
      { name: 'expiryDate', label: 'Expiry Date', type: 'date', required: true },
      { name: 'supplier', label: 'Supplier', type: 'text', required: true }
    ],
    laboratory: [
      { name: 'patientName', label: 'Patient Name', type: 'text', required: true },
      { name: 'testName', label: 'Test Name', type: 'text', required: true },
      { name: 'date', label: 'Test Date', type: 'date', required: true },
      { name: 'status', label: 'Status', type: 'select', options: ['Pending', 'In Progress', 'Completed'], required: true },
      { name: 'result', label: 'Result', type: 'text', required: false }
    ],
    staff: [
      { name: 'name', label: 'Staff Name', type: 'text', required: true },
      { name: 'role', label: 'Role', type: 'select', options: ['Nurse', 'Technician', 'Receptionist', 'Admin'], required: true },
      { name: 'department', label: 'Department', type: 'text', required: true },
      { name: 'shift', label: 'Shift', type: 'select', options: ['Day', 'Night', 'Rotating'], required: true },
      { name: 'contact', label: 'Contact Number', type: 'tel', required: true }
    ],
    equipment: [
      { name: 'name', label: 'Equipment Name', type: 'text', required: true },
      { name: 'serialNo', label: 'Serial Number', type: 'text', required: true },
      { name: 'status', label: 'Status', type: 'select', options: ['Operational', 'Under Maintenance', 'Out of Service'], required: true },
      { name: 'lastMaintenance', label: 'Last Maintenance', type: 'date', required: true },
      { name: 'nextMaintenance', label: 'Next Maintenance', type: 'date', required: true }
    ],
    bloodbank: [
      { name: 'bloodGroup', label: 'Blood Group', type: 'select', options: ['A+', 'A-', 'B+', 'B-', 'O+', 'O-', 'AB+', 'AB-'], required: true },
      { name: 'units', label: 'Units', type: 'number', required: true },
      { name: 'donor', label: 'Donor Name', type: 'text', required: true },
      { name: 'collectionDate', label: 'Collection Date', type: 'date', required: true },
      { name: 'expiryDate', label: 'Expiry Date', type: 'date', required: true }
    ]
  };

  const getStateAndSetter = (module) => {
    const stateMap = {
      patients: [patients, setPatients],
      doctors: [doctors, setDoctors],
      appointments: [appointments, setAppointments],
      billing: [bills, setBills],
      pharmacy: [pharmacy, setPharmacy],
      laboratory: [labTests, setLabTests],
      staff: [staff, setStaff],
      equipment: [equipment, setEquipment],
      bloodbank: [bloodBank, setBloodBank]
    };
    return stateMap[module];
  };

  const openAddModal = () => {
    setModalMode('add');
    setCurrentRecord(null);
    setFormData({});
    setShowModal(true);
  };

  const openEditModal = (record) => {
    setModalMode('edit');
    setCurrentRecord(record);
    setFormData(record);
    setShowModal(true);
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this record?')) {
      const [data, setData] = getStateAndSetter(activeModule);
      setData(data.filter(item => item.id !== id));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const [data, setData] = getStateAndSetter(activeModule);
    
    if (modalMode === 'add') {
      const newId = Math.max(...data.map(item => item.id), 0) + 1;
      setData([...data, { id: newId, ...formData }]);
    } else {
      setData(data.map(item => item.id === currentRecord.id ? { ...item, ...formData } : item));
    }
    
    setShowModal(false);
    setFormData({});
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const FormModal = () => {
    const config = formConfigs[activeModule];
    if (!config) return null;

    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
        <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
          <div className="sticky top-0 bg-white border-b px-6 py-4 flex items-center justify-between">
            <h2 className="text-2xl font-bold text-gray-800">
              {modalMode === 'add' ? 'Add New Record' : 'Edit Record'}
            </h2>
            <button onClick={() => setShowModal(false)} className="p-2 hover:bg-gray-100 rounded-lg transition">
              <XCircle className="w-6 h-6 text-gray-600" />
            </button>
          </div>
          
          <form onSubmit={handleSubmit} className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {config.map((field) => (
                <div key={field.name}>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    {field.label} {field.required && <span className="text-red-500">*</span>}
                  </label>
                  
                  {field.type === 'select' ? (
                    <select
                      name={field.name}
                      value={formData[field.name] || ''}
                      onChange={handleInputChange}
                      required={field.required}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="">Select {field.label}</option>
                      {field.options.map(opt => (
                        <option key={opt} value={opt}>{opt}</option>
                      ))}
                    </select>
                  ) : (
                    <input
                      type={field.type}
                      name={field.name}
                      value={formData[field.name] || ''}
                      onChange={handleInputChange}
                      required={field.required}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder={`Enter ${field.label}`}
                    />
                  )}
                </div>
              ))}
            </div>
            
            <div className="flex gap-3 mt-6">
              <button
                type="submit"
                className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-semibold"
              >
                <Save className="w-5 h-5" />
                {modalMode === 'add' ? 'Add Record' : 'Update Record'}
              </button>
              <button
                type="button"
                onClick={() => setShowModal(false)}
                className="px-6 py-3 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition font-semibold"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  };

  const DashboardModule = () => (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold text-gray-800">Admin Dashboard</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-6 text-white shadow-lg">
          <Users className="w-12 h-12 mb-3 opacity-80" />
          <h3 className="text-2xl font-bold">{patients.length}</h3>
          <p className="text-blue-100">Total Patients</p>
        </div>
        <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl p-6 text-white shadow-lg">
          <Stethoscope className="w-12 h-12 mb-3 opacity-80" />
          <h3 className="text-2xl font-bold">{doctors.length}</h3>
          <p className="text-green-100">Total Doctors</p>
        </div>
        <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl p-6 text-white shadow-lg">
          <Calendar className="w-12 h-12 mb-3 opacity-80" />
          <h3 className="text-2xl font-bold">{appointments.length}</h3>
          <p className="text-purple-100">Appointments Today</p>
        </div>
        <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl p-6 text-white shadow-lg">
          <DollarSign className="w-12 h-12 mb-3 opacity-80" />
          <h3 className="text-2xl font-bold">₹{bills.reduce((sum, b) => sum + b.amount, 0).toLocaleString()}</h3>
          <p className="text-orange-100">Total Revenue</p>
        </div>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h3 className="text-xl font-bold mb-4 text-gray-800">Recent Appointments</h3>
          <div className="space-y-3">
            {appointments.slice(0, 3).map(apt => (
              <div key={apt.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div>
                  <p className="font-semibold text-gray-800">{apt.patientName}</p>
                  <p className="text-sm text-gray-600">{apt.doctorName}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium text-gray-700">{apt.date}</p>
                  <span className="text-xs px-2 py-1 bg-green-100 text-green-700 rounded-full">{apt.status}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h3 className="text-xl font-bold mb-4 text-gray-800">Blood Bank Status</h3>
          <div className="space-y-3">
            {bloodBank.map(blood => (
              <div key={blood.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center gap-3">
                  <Droplet className="w-8 h-8 text-red-500" />
                  <div>
                    <p className="font-semibold text-gray-800">{blood.bloodGroup}</p>
                    <p className="text-sm text-gray-600">{blood.units} units available</p>
                  </div>
                </div>
                <div className={`px-3 py-1 rounded-full text-sm ${blood.units > 30 ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
                  {blood.units > 30 ? 'Adequate' : 'Low Stock'}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  const DataTable = ({ title, data, displayColumns, icon: Icon }) => {
    const filteredData = data.filter(item => 
      Object.values(item).some(val => 
        String(val).toLowerCase().includes(searchTerm.toLowerCase())
      )
    );

    return (
      <div className="bg-white rounded-xl shadow-lg p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <Icon className="w-8 h-8 text-blue-600" />
            <h2 className="text-2xl font-bold text-gray-800">{title}</h2>
          </div>
          <button 
            onClick={openAddModal} 
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
          >
            <Plus className="w-5 h-5" />
            Add New
          </button>
        </div>
        
        <div className="mb-4">
          <div className="relative">
            <Search className="w-5 h-5 absolute left-3 top-3 text-gray-400" />
            <input
              type="text"
              placeholder="Search..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-50">
                {displayColumns.map((col, idx) => (
                  <th key={idx} className="px-4 py-3 text-left text-sm font-semibold text-gray-700">{col}</th>
                ))}
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filteredData.map((row) => (
                <tr key={row.id} className="hover:bg-gray-50 transition">
                  {Object.entries(row).slice(1).map(([key, val], i) => (
                    <td key={i} className="px-4 py-3 text-sm text-gray-700">{val}</td>
                  ))}
                  <td className="px-4 py-3">
                    <div className="flex gap-2">
                      <button 
                        onClick={() => openEditModal(row)}
                        className="p-2 text-green-600 hover:bg-green-50 rounded-lg transition"
                        title="Edit"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button 
                        onClick={() => handleDelete(row.id)}
                        className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition"
                        title="Delete"
                      >
                        <Trash2 className="w-4 h-4" />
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

  const renderModule = () => {
    const getDisplayColumns = (data) => {
      if (data.length === 0) return [];
      return Object.keys(data[0]).slice(1);
    };

    switch(activeModule) {
      case 'dashboard':
        return <DashboardModule />;
      case 'patients':
        return <DataTable title="Patient Management" data={patients} displayColumns={getDisplayColumns(patients)} icon={Users} />;
      case 'doctors':
        return <DataTable title="Doctor Management" data={doctors} displayColumns={getDisplayColumns(doctors)} icon={Stethoscope} />;
      case 'appointments':
        return <DataTable title="Appointment Scheduling" data={appointments} displayColumns={getDisplayColumns(appointments)} icon={Calendar} />;
      case 'billing':
        return <DataTable title="Billing & Payment" data={bills} displayColumns={getDisplayColumns(bills)} icon={DollarSign} />;
      case 'pharmacy':
        return <DataTable title="Pharmacy Management" data={pharmacy} displayColumns={getDisplayColumns(pharmacy)} icon={Pill} />;
      case 'laboratory':
        return <DataTable title="Laboratory Management" data={labTests} displayColumns={getDisplayColumns(labTests)} icon={TestTube} />;
      case 'staff':
        return <DataTable title="Staff Management" data={staff} displayColumns={getDisplayColumns(staff)} icon={UserCog} />;
      case 'equipment':
        return <DataTable title="Biomedical Equipment" data={equipment} displayColumns={getDisplayColumns(equipment)} icon={Activity} />;
      case 'bloodbank':
        return <DataTable title="Blood Bank Management" data={bloodBank} displayColumns={getDisplayColumns(bloodBank)} icon={Droplet} />;
      default:
        return <DashboardModule />;
    }
  };

  return (
    <div className="flex h-screen bg-gray-100">
      {showModal && <FormModal />}
      
      <aside className={`${sidebarOpen ? 'w-64' : 'w-20'} bg-gradient-to-b from-blue-900 to-blue-800 text-white transition-all duration-300 flex flex-col`}>
        <div className="p-6 flex items-center justify-between border-b border-blue-700">
          {sidebarOpen && <h1 className="text-xl font-bold">HealthCare+</h1>}
          <button onClick={() => setSidebarOpen(!sidebarOpen)} className="p-2 hover:bg-blue-700 rounded-lg transition">
            {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
        
        <nav className="flex-1 py-6 overflow-y-auto">
          {modules.map(module => (
            <button
              key={module.id}
              onClick={() => setActiveModule(module.id)}
              className={`w-full flex items-center gap-3 px-6 py-3 hover:bg-blue-700 transition ${activeModule === module.id ? 'bg-blue-700 border-r-4 border-white' : ''}`}
            >
              <module.icon className="w-5 h-5" />
              {sidebarOpen && <span className="font-medium">{module.name}</span>}
            </button>
          ))}
        </nav>
        
        <button className="flex items-center gap-3 px-6 py-4 border-t border-blue-700 hover:bg-blue-700 transition">
          <LogOut className="w-5 h-5" />
          {sidebarOpen && <span>Logout</span>}
        </button>
      </aside>

      <main className="flex-1 overflow-y-auto">
        <header className="bg-white shadow-sm p-6 border-b">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-800">Hospital Management System</h1>
              <p className="text-gray-600 mt-1">Welcome back, Admin</p>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-right">
                <p className="text-sm text-gray-600">Current Date</p>
                <p className="font-semibold text-gray-800">October 17, 2025</p>
              </div>
              <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold text-lg">
                A
              </div>
            </div>
          </div>
        </header>
        
        <div className="p-6">
          {renderModule()}
        </div>
      </main>
    </div>
  );
};

export default HospitalManagementSystem;