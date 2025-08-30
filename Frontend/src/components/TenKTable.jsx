import React, { useState, useEffect, useMemo } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import '../styles/TenKTable.css';
import AutoCompleteSearch from './AutoCompleteSearch';
import api from '../utils/api';
import config from '../config/config';

const formatDate = (dateString) => {
  if (!dateString || dateString === '-') return '-';
  try {
    const date = new Date(dateString);
    if (isNaN(date.getTime())) return '-';
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  } catch (error) {
    return '-';
  }
};

const TenKTable = ({ selectedMonth, selectedCollege }) => {
  // Hardcoded student data to replace backend API calls
  const [students, setStudents] = useState([
    { _id: '1', 'Upload date': '2024-12-10', 'Date of payment': '2024-12-08', 'Transaction id': 'TXN001234', 'First Name': 'Arjun', 'Last Name': 'Kumar', 'College': 'Anna University', '10K': 'Yes', 'Sem Fee': 'Yes' },
    { _id: '2', 'Upload date': '2024-12-10', 'Date of payment': '2024-12-07', 'Transaction id': 'TXN001235', 'First Name': 'Priya', 'Last Name': 'Sharma', 'College': 'VIT University', '10K': 'Yes', 'Sem Fee': 'No' },
    { _id: '3', 'Upload date': '2024-12-09', 'Date of payment': '2024-12-06', 'Transaction id': 'TXN001236', 'First Name': 'Rahul', 'Last Name': 'Singh', 'College': 'SRM University', '10K': 'Yes', 'Sem Fee': 'Yes' },
    { _id: '4', 'Upload date': '2024-12-09', 'Date of payment': '2024-12-05', 'Transaction id': 'TXN001237', 'First Name': 'Sneha', 'Last Name': 'Patel', 'College': 'Amrita University', '10K': 'Yes', 'Sem Fee': 'No' },
    { _id: '5', 'Upload date': '2024-12-08', 'Date of payment': '2024-12-04', 'Transaction id': 'TXN001238', 'First Name': 'Vikram', 'Last Name': 'Reddy', 'College': 'SSN College of Engineering', '10K': 'Yes', 'Sem Fee': 'Yes' },
    { _id: '6', 'Upload date': '2024-12-08', 'Date of payment': '2024-12-03', 'Transaction id': 'TXN001239', 'First Name': 'Anita', 'Last Name': 'Gupta', 'College': 'PSG College of Technology', '10K': 'Yes', 'Sem Fee': 'No' },
    { _id: '7', 'Upload date': '2024-12-07', 'Date of payment': '2024-12-02', 'Transaction id': 'TXN001240', 'First Name': 'Karthik', 'Last Name': 'Nair', 'College': 'Thiagarajar College of Engineering', '10K': 'Yes', 'Sem Fee': 'Yes' },
    { _id: '8', 'Upload date': '2024-12-07', 'Date of payment': '2024-12-01', 'Transaction id': 'TXN001241', 'First Name': 'Meera', 'Last Name': 'Iyer', 'College': 'MIT Campus', '10K': 'Yes', 'Sem Fee': 'No' },
    { _id: '9', 'Upload date': '2024-12-06', 'Date of payment': '2024-11-30', 'Transaction id': 'TXN001242', 'First Name': 'Arun', 'Last Name': 'Krishnan', 'College': 'CEG Campus', '10K': 'Yes', 'Sem Fee': 'Yes' },
    { _id: '10', 'Upload date': '2024-12-06', 'Date of payment': '2024-11-29', 'Transaction id': 'TXN001243', 'First Name': 'Divya', 'Last Name': 'Menon', 'College': 'Coimbatore Institute of Technology', '10K': 'Yes', 'Sem Fee': 'No' },
    { _id: '11', 'Upload date': '2024-12-05', 'Date of payment': '2024-11-28', 'Transaction id': 'TXN001244', 'First Name': 'Suresh', 'Last Name': 'Babu', 'College': 'Madras Institute of Technology', '10K': 'Yes', 'Sem Fee': 'Yes' },
    { _id: '12', 'Upload date': '2024-12-05', 'Date of payment': '2024-11-27', 'Transaction id': 'TXN001245', 'First Name': 'Lakshmi', 'Last Name': 'Raman', 'College': 'Kumaraguru College of Technology', '10K': 'Yes', 'Sem Fee': 'No' },
    { _id: '13', 'Upload date': '2024-12-04', 'Date of payment': '2024-11-26', 'Transaction id': 'TXN001246', 'First Name': 'Rajesh', 'Last Name': 'Kumar', 'College': 'Anna University', '10K': 'No', 'Sem Fee': 'No' },
    { _id: '14', 'Upload date': '2024-12-04', 'Date of payment': '2024-11-25', 'Transaction id': 'TXN001247', 'First Name': 'Pooja', 'Last Name': 'Verma', 'College': 'VIT University', '10K': 'No', 'Sem Fee': 'Yes' },
    { _id: '15', 'Upload date': '2024-12-03', 'Date of payment': '2024-11-24', 'Transaction id': 'TXN001248', 'First Name': 'Manoj', 'Last Name': 'Pillai', 'College': 'SRM University', '10K': 'No', 'Sem Fee': 'No' }
  ]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [searchFields] = useState(['firstName', 'lastName', 'transactionId', 'college']);
  const [lastUpdate, setLastUpdate] = useState('15/12/2024');
  const [lastUpdateTime, setLastUpdateTime] = useState('15/12/2024');
  const itemsPerPage = 10;

  useEffect(() => {
    // Simulate data loading without API calls
    setLoading(false);
    setError(null);
    setLastUpdate('15/12/2024');
  }, []);

  useEffect(() => {
    // Simulate last update time without API calls
    setLastUpdateTime('15/12/2024');
  }, []);

  const filteredStudents = useMemo(() => {
    if (!Array.isArray(students)) return [];
    
    let filtered = [...students];

    if (selectedCollege) {
      filtered = filtered.filter(student =>
        student?.['College']?.toLowerCase() === selectedCollege.toLowerCase()
      );
    }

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

  const handleSearch = (term) => {
    setSearchTerm(term);
    setCurrentPage(1);
  };

  const handleSuggestionSelect = (suggestion) => {
    setSearchTerm(suggestion);
    setCurrentPage(1);
  };

  useEffect(() => {
    setCurrentPage(1);
  }, [selectedCollege, searchTerm]);

  if (loading) {
    return (
      <div className="tenk-table-wrapper">
        <div className="animate-pulse text-center p-4">Loading...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="tenk-table-wrapper">
        <div className="text-red-500 text-center p-4">Error: {error}</div>
      </div>
    );
  }

  return (
    <div className="tenk-table-wrapper">
      <div className="tenk-table-header">
        <div className="tenk-table-title-section">
          <h2 className="tenk-table-title">
            Student Records - 10K Paid
            {selectedCollege && <span> - {selectedCollege}</span>}
          </h2>
          {lastUpdate && (
            <p className="tenk-table-date">
              Last updated: {lastUpdate}
            </p>
          )}
        </div>
        <div className="tenk-table-search">
          <AutoCompleteSearch
            onSearch={handleSearch}
            onSuggestionSelect={handleSuggestionSelect}
            searchFields={searchFields}
            placeholder="Search by name, transaction ID, or college..."
          />
        </div>
      </div>

      <div className="tenk-table-container">
        <table className="tenk-table">
          <thead>
            <tr>
              <th>Upload Date</th>
              <th>Date of Payment</th>
              <th>Transaction ID</th>
              <th>First Name</th>
              <th>Last Name</th>
              <th>College</th>
              <th>10K</th>
              <th>Sem Fee</th>
            </tr>
          </thead>
          <tbody>
            {currentStudents.length > 0 ? (
              currentStudents.map((student) => (
                <tr key={student._id}>
                  <td>{student?.['Upload date'] || 'N/A'}</td>
                  <td>{student?.['Date of payment'] || 'N/A'}</td>
                  <td>{student?.['Transaction id'] || 'N/A'}</td>
                  <td className="font-semibold">{student?.['First Name'] || 'N/A'}</td>
                  <td className="font-semibold">{student?.['Last Name'] || 'N/A'}</td>
                  <td>{student?.['College']?.trim() || 'N/A'}</td>
                  <td>
                    <span className={`tenk-badge ${(student?.['10K'] || '').toLowerCase() === 'yes' ? 'yes' : 'no'}`}>
                      {student?.['10K'] || 'No'}
                    </span>
                  </td>
                  <td>
                    <span className={`sem-badge ${(student?.['Sem Fee'] || '').toLowerCase() === 'yes' ? 'yes' : 'no'}`}>
                      {student?.['Sem Fee'] || 'No'}
                    </span>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={8} style={{ textAlign: 'center' }}>
                  No students found matching your search criteria
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="tenk-table-footer">
        <div>
          Showing {startIndex + 1} to {Math.min(endIndex, filteredStudents.length)} of {filteredStudents.length} entries
        </div>
        <div className="tenk-table-pagination">
          <button
            className="tenk-pagination-button"
            onClick={() => handlePageChange(currentPage - 1)}
            disabled={currentPage === 1}
          >
            <ChevronLeft size={16} />
          </button>
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
            <button
              key={page}
              className={`tenk-pagination-button page-number ${currentPage === page ? 'active' : ''}`}
              onClick={() => handlePageChange(page)}
            >
              {page}
            </button>
          ))}
          <button
            className="tenk-pagination-button"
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

export default TenKTable;
