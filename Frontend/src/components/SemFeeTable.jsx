import React, { useEffect, useState, useMemo } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import '../styles/SemFeeTable.css';
import AutoCompleteSearch from './AutoCompleteSearch';
import { FaSearch } from 'react-icons/fa';
import api from '../utils/api';

const SemFeeTable = ({ selectedMonth = null, selectedCollege = null }) => {
  const [searchTerm, setSearchTerm] = useState('');
  // Hardcoded student data to replace backend API calls
  const [students, setStudents] = useState([
    { _id: '1', 'Upload date': '2024-12-10', 'Date of payment': '2024-12-08', 'Transaction id': 'SEM001234', 'First Name': 'Arjun', 'Last Name': 'Kumar', 'College': 'Anna University', '10K': 'Yes', 'Sem Fee': 'Yes' },
    { _id: '2', 'Upload date': '2024-12-10', 'Date of payment': '2024-12-07', 'Transaction id': 'SEM001235', 'First Name': 'Priya', 'Last Name': 'Sharma', 'College': 'VIT University', '10K': 'Yes', 'Sem Fee': 'No' },
    { _id: '3', 'Upload date': '2024-12-09', 'Date of payment': '2024-12-06', 'Transaction id': 'SEM001236', 'First Name': 'Rahul', 'Last Name': 'Singh', 'College': 'SRM University', '10K': 'Yes', 'Sem Fee': 'Yes' },
    { _id: '4', 'Upload date': '2024-12-09', 'Date of payment': '2024-12-05', 'Transaction id': 'SEM001237', 'First Name': 'Sneha', 'Last Name': 'Patel', 'College': 'Amrita University', '10K': 'Yes', 'Sem Fee': 'No' },
    { _id: '5', 'Upload date': '2024-12-08', 'Date of payment': '2024-12-04', 'Transaction id': 'SEM001238', 'First Name': 'Vikram', 'Last Name': 'Reddy', 'College': 'SSN College of Engineering', '10K': 'Yes', 'Sem Fee': 'Yes' },
    { _id: '6', 'Upload date': '2024-12-08', 'Date of payment': '2024-12-03', 'Transaction id': 'SEM001239', 'First Name': 'Anita', 'Last Name': 'Gupta', 'College': 'PSG College of Technology', '10K': 'Yes', 'Sem Fee': 'No' },
    { _id: '7', 'Upload date': '2024-12-07', 'Date of payment': '2024-12-02', 'Transaction id': 'SEM001240', 'First Name': 'Karthik', 'Last Name': 'Nair', 'College': 'Thiagarajar College of Engineering', '10K': 'Yes', 'Sem Fee': 'Yes' },
    { _id: '8', 'Upload date': '2024-12-07', 'Date of payment': '2024-12-01', 'Transaction id': 'SEM001241', 'First Name': 'Meera', 'Last Name': 'Iyer', 'College': 'MIT Campus', '10K': 'Yes', 'Sem Fee': 'No' },
    { _id: '9', 'Upload date': '2024-12-06', 'Date of payment': '2024-11-30', 'Transaction id': 'SEM001242', 'First Name': 'Arun', 'Last Name': 'Krishnan', 'College': 'CEG Campus', '10K': 'Yes', 'Sem Fee': 'Yes' },
    { _id: '10', 'Upload date': '2024-12-06', 'Date of payment': '2024-11-29', 'Transaction id': 'SEM001243', 'First Name': 'Divya', 'Last Name': 'Menon', 'College': 'Coimbatore Institute of Technology', '10K': 'Yes', 'Sem Fee': 'No' },
    { _id: '11', 'Upload date': '2024-12-05', 'Date of payment': '2024-11-28', 'Transaction id': 'SEM001244', 'First Name': 'Suresh', 'Last Name': 'Babu', 'College': 'Madras Institute of Technology', '10K': 'Yes', 'Sem Fee': 'Yes' },
    { _id: '12', 'Upload date': '2024-12-05', 'Date of payment': '2024-11-27', 'Transaction id': 'SEM001245', 'First Name': 'Lakshmi', 'Last Name': 'Raman', 'College': 'Kumaraguru College of Technology', '10K': 'Yes', 'Sem Fee': 'No' },
    { _id: '13', 'Upload date': '2024-12-04', 'Date of payment': '2024-11-26', 'Transaction id': 'SEM001246', 'First Name': 'Rajesh', 'Last Name': 'Kumar', 'College': 'Anna University', '10K': 'No', 'Sem Fee': 'No' },
    { _id: '14', 'Upload date': '2024-12-04', 'Date of payment': '2024-11-25', 'Transaction id': 'SEM001247', 'First Name': 'Pooja', 'Last Name': 'Verma', 'College': 'VIT University', '10K': 'No', 'Sem Fee': 'Yes' },
    { _id: '15', 'Upload date': '2024-12-03', 'Date of payment': '2024-11-24', 'Transaction id': 'SEM001248', 'First Name': 'Manoj', 'Last Name': 'Pillai', 'College': 'SRM University', '10K': 'No', 'Sem Fee': 'No' },
    { _id: '16', 'Upload date': '2024-12-02', 'Date of payment': '2024-11-23', 'Transaction id': 'SEM001249', 'First Name': 'Kavya', 'Last Name': 'Nair', 'College': 'Amrita University', '10K': 'Yes', 'Sem Fee': 'Yes' },
    { _id: '17', 'Upload date': '2024-12-01', 'Date of payment': '2024-11-22', 'Transaction id': 'SEM001250', 'First Name': 'Ravi', 'Last Name': 'Chandran', 'College': 'SSN College of Engineering', '10K': 'No', 'Sem Fee': 'Yes' },
    { _id: '18', 'Upload date': '2024-11-30', 'Date of payment': '2024-11-21', 'Transaction id': 'SEM001251', 'First Name': 'Sita', 'Last Name': 'Devi', 'College': 'PSG College of Technology', '10K': 'Yes', 'Sem Fee': 'No' },
    { _id: '19', 'Upload date': '2024-11-29', 'Date of payment': '2024-11-20', 'Transaction id': 'SEM001252', 'First Name': 'Gopal', 'Last Name': 'Krishna', 'College': 'Thiagarajar College of Engineering', '10K': 'No', 'Sem Fee': 'Yes' },
    { _id: '20', 'Upload date': '2024-11-28', 'Date of payment': '2024-11-19', 'Transaction id': 'SEM001253', 'First Name': 'Radha', 'Last Name': 'Mohan', 'College': 'MIT Campus', '10K': 'Yes', 'Sem Fee': 'Yes' }
  ]);
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const itemsPerPage = 10;
  const [searchFields] = useState(['firstName', 'lastName', 'transactionId', 'college']);
  const [lastUpdate, setLastUpdate] = useState('15/12/2024');

  useEffect(() => {
    // Simulate data loading without API calls
    setLoading(false);
    setError(null);
    setLastUpdate('15/12/2024');
  }, []);

  const filteredStudents = useMemo(() => {
      let filtered = students;
  
      // Filter by college if selected
      if (selectedCollege) {
        filtered = filtered.filter(student => 
          student?.['College']?.toLowerCase() === selectedCollege.toLowerCase()
        );
      }
      
      // Filter by search term if present
      if (searchTerm) {
        const searchLower = searchTerm.toLowerCase();
        filtered = filtered.filter(student => {
          const firstName = student?.['First Name'] || '';
          const lastName = student?.['Last Name'] || '';
          const transactionId = student?.['Transaction id'] || '';
          const college = student?.['College'] || '';
          return firstName.toLowerCase().includes(searchLower) ||
                 lastName.toLowerCase().includes(searchLower) ||
                 transactionId.toString().includes(searchLower) ||
                 college.toLowerCase().includes(searchLower);
        });
      }
  
      return filtered;
    }, [students, searchTerm, selectedCollege]);

  const totalPages = Math.ceil(filteredStudents.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentStudents = filteredStudents.slice(startIndex, endIndex);

  const handlePageChange = (newPage) => {
    if (newPage >= 1 && newPage <= totalPages) {
      setCurrentPage(newPage);
    }
  };

  useEffect(() => {
    setCurrentPage(1);
  }, [selectedMonth, selectedCollege, searchTerm]);

  // Function to handle suggestion selection
  const handleSuggestionSelect = (suggestion) => {
    setSearchTerm(suggestion);
    // Trigger the search immediately when a suggestion is selected
    handleSearch(suggestion);
  };

  // Modified handleSearch function
  const handleSearch = async (term = searchTerm) => {
    setSearchTerm(term);
  };

  if (!students.length) {
    return <div>Loading...</div>;
  }

  return (
    <div className="semfee-table-wrapper">
      <div className="semfee-table-header">
        <div className="semfee-table-title-section">
          <h2 className="semfee-table-title">
            Semester Fee Records
            {selectedCollege && <span> - {selectedCollege}</span>}
          </h2>
          <p className="semfee-table-date">
          Last updated: {lastUpdate}
          </p>
        </div>
        <div className="semfee-table-search">
          <AutoCompleteSearch
            onSearch={handleSearch}
            onSuggestionSelect={handleSuggestionSelect}
            searchFields={searchFields}
              placeholder="Search by name, transaction ID, or college..."
            />
        </div>
      </div>

      <div className="semfee-table-container">
        <table className="semfee-table">
          <thead>
            <tr className="semfee-table-header-row">
              <th className="semfee-table-header-cell">Upload Date</th>
              <th className="semfee-table-header-cell">Date of Payment</th>
              <th className="semfee-table-header-cell">Transaction ID</th>
              <th className="semfee-table-header-cell">First Name</th>
              <th className="semfee-table-header-cell">Last Name</th>
              <th className="semfee-table-header-cell">College</th>
              <th className="semfee-table-header-cell">10K</th>
              <th className="semfee-table-header-cell">Sem Fee</th>
            </tr>
          </thead>
          <tbody>
            {currentStudents.length > 0 ? (
              currentStudents.map((student, index) => (
                <tr key={student._id || index} className="semfee-table-row">
                  <td className="semfee-table-cell">{student['Upload date'] || "N/A"}</td>
                  <td className="semfee-table-cell">{student['Date of payment'] || "N/A"}</td>
                  <td className="semfee-table-cell">{student['Transaction id'] || "N/A"}</td>
                  <td className="semfee-table-cell font-semibold">{student['First Name'] || "N/A"}</td>
                  <td className="semfee-table-cell font-semibold">{student['Last Name'] || "N/A"}</td>
                  <td className="semfee-table-cell">{student['College'] || "N/A"}</td>
                  <td>
                    {student?.['10K'] ? (
                      <span className={`tenk-badge ${student['10K'].toLowerCase() === 'yes' ? 'yes' : 'no'}`}>
                        {student['10K']}
                      </span>
                    ) : '-'}
                  </td>
                  <td>
                    {typeof student?.['Sem Fee'] === 'string' ? (
                      <span className={`sem-badge ${student['Sem Fee'].trim().toLowerCase() === 'yes' ? 'yes' : 'no'}`}>
                        {student['Sem Fee']}
                      </span>
                    ) : '-'}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="8" className="semfee-table-no-results">
                  No students found matching your search criteria.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="semfee-table-footer">
        <div>
          Showing {startIndex + 1} to {Math.min(endIndex, filteredStudents.length)} of {filteredStudents.length} entries
        </div>
        <div className="semfee-table-pagination">
          <button
            className="semfee-pagination-button"
            onClick={() => handlePageChange(currentPage - 1)}
            disabled={currentPage === 1}
          >
            <ChevronLeft size={16} />
          </button>
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
            <button
              key={page}
              className={`semfee-pagination-button page-number ${currentPage === page ? 'active' : ''}`}
              onClick={() => handlePageChange(page)}
            >
              {page}
            </button>
          ))}
          <button
            className="semfee-pagination-button"
            onClick={() => handlePageChange(currentPage + 1)}
            disabled={currentPage === totalPages}
          >
            <ChevronRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default SemFeeTable;