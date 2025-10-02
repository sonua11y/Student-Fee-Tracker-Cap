import React, { useEffect, useState, useMemo } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import '../styles/SemFeeTable.css';
import AutoCompleteSearch from './AutoCompleteSearch';
import { FaSearch } from 'react-icons/fa';
import api from '../utils/api';

const SemFeeTable = ({ selectedMonth = null, selectedCollege = null }) => {
  const [searchTerm, setSearchTerm] = useState('');
  // Generate 150 students consistent with TenKTable
  const [students, setStudents] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const itemsPerPage = 10;
  const [searchFields] = useState(['firstName', 'lastName', 'transactionId', 'college']);
  const [lastUpdate, setLastUpdate] = useState('15/12/2024');

  useEffect(() => {
    const distribution = [
      { college: 'Alliance University, Bengaluru', count: 18 },
      { college: 'AMET University, Chennai', count: 16 },
      { college: 'Chitkara University, Baddi', count: 16 },
      { college: 'JECRC University, Jaipur', count: 15 },
      { college: 'Kalasalingam Academy of Research and Education (KARE), Srivilliputhur', count: 15 },
      { college: 'Lovely Professional University, Jalandhar', count: 16 },
      { college: 'MIT-ADT, Pune', count: 14 },
      { college: 'NICHE, Kanyakumari', count: 14 },
      { college: 'RV University, Bengaluru', count: 13 },
      { college: 'Yenepoya University, Mangaluru', count: 13 }
    ];
    const semFeeYes = 60; // sync with metrics
    const tenKYes = 120;
    const records = [];
    let seq = 1;
    let semYesAssigned = 0;
    let tenKYesAssigned = 0;
    const makeId = (n) => n.toString().padStart(3, '0');
    distribution.forEach((d) => {
      for (let i = 0; i < d.count; i++) {
        const assignSem = semYesAssigned < semFeeYes;
        const assign10K = tenKYesAssigned < tenKYes;
        records.push({
          _id: String(seq),
          'Upload date': '2024-12-10',
          'Date of payment': assign10K ? '2024-12-08' : '-',
          'Transaction id': `SEM${makeId(1000 + seq)}`,
          'First Name': `Student${makeId(seq)}`,
          'Last Name': 'A',
          'College': d.college,
          '10K': assign10K ? 'Yes' : 'No',
          'Sem Fee': assignSem ? 'Yes' : 'No'
        });
        if (assignSem) semYesAssigned += 1;
        if (assign10K) tenKYesAssigned += 1;
        seq += 1;
      }
    });
    setStudents(records);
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