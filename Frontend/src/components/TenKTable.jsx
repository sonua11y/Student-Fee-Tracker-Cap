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
  // Generate 150 students based on admission distribution
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [searchFields] = useState(['firstName', 'lastName', 'transactionId', 'college']);
  const [lastUpdate, setLastUpdate] = useState('15/12/2024');
  const [lastUpdateTime, setLastUpdateTime] = useState('15/12/2024');
  const itemsPerPage = 10;

  useEffect(() => {
    // Create 150 consistent mock records from distribution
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
    const total = distribution.reduce((s, d) => s + d.count, 0);
    const semFeeYes = 60; // keep in sync with metrics
    const tenKYes = 120;
    const records = [];
    let seq = 1;
    let semYesAssigned = 0;
    let tenKYesAssigned = 0;
    const makeId = (n) => n.toString().padStart(3, '0');
    distribution.forEach((d) => {
      for (let i = 0; i < d.count; i++) {
        const idx = seq;
        const assignSem = semYesAssigned < semFeeYes;
        const assign10K = tenKYesAssigned < tenKYes;
        const rec = {
          _id: String(seq),
          'Upload date': '2024-12-10',
          'Date of payment': assign10K ? '2024-12-08' : '-',
          'Transaction id': `TXN${makeId(1000 + seq)}`,
          'First Name': `Student${makeId(seq)}`,
          'Last Name': 'A',
          'College': d.college,
          '10K': assign10K ? 'Yes' : 'No',
          'Sem Fee': assignSem ? 'Yes' : 'No'
        };
        if (assignSem) semYesAssigned += 1;
        if (assign10K) tenKYesAssigned += 1;
        records.push(rec);
        seq += 1;
      }
    });
    setStudents(records);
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
