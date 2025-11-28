import React, { useState, useMemo } from 'react';
import './App.css';

function App() {
  const [students] = useState([
    { id: 1, name: 'Akhil', math: 85, english: 90, science: 88, history: 92 },
    { id: 2, name: ' Dhanya', math: 92, english: 85, science: 90, history: 88 },
    { id: 3, name: ' Ram', math: 78, english: 88, science: 85, history: 80 },
    { id: 4, name: ' Charan', math: 95, english: 92, science: 94, history: 96 },
    { id: 5, name: 'Arya', math: 72, english: 75, science: 78, history: 74 },
  ]);

  const [sortConfig, setSortConfig] = useState({ key: 'name', direction: 'asc' });
  const [filterSubject, setFilterSubject] = useState('all');
  const [filterScoreMin, setFilterScoreMin] = useState(0);
  const [filterScoreMax, setFilterScoreMax] = useState(100);

  const subjects = ['math', 'english', 'science', 'history'];

  const filteredAndSortedData = useMemo(() => {
    let filtered = students.slice();

    // Filter by subject and score range
    if (filterSubject !== 'all') {
      filtered = filtered.filter(student => {
        const score = student[filterSubject];
        return score >= filterScoreMin && score <= filterScoreMax;
      });
    } else {
      // If 'all' subjects selected, filter by average score
      filtered = filtered.filter(student => {
        const avg = subjects.reduce((sum, subject) => sum + student[subject], 0) / subjects.length;
        return avg >= filterScoreMin && avg <= filterScoreMax;
      });
    }

    // Sort
    filtered.sort((a, b) => {
      let aVal = a[sortConfig.key];
      let bVal = b[sortConfig.key];

      if (typeof aVal === 'string') {
        aVal = aVal.toLowerCase();
        bVal = bVal.toLowerCase();
      }

      if (aVal < bVal) return sortConfig.direction === 'asc' ? -1 : 1;
      if (aVal > bVal) return sortConfig.direction === 'asc' ? 1 : -1;
      return 0;
    });

    return filtered;
  }, [students, sortConfig, filterSubject, filterScoreMin, filterScoreMax]);

  const handleSort = (key) => {
    setSortConfig({
      key,
      direction: sortConfig.key === key && sortConfig.direction === 'asc' ? 'desc' : 'asc',
    });
  };

  return (
    <div className="container">
      <h1>Student Marks Table</h1>

      <div className="filters">
        <div className="filter-group">
          <label>Subject:</label>
          <select value={filterSubject} onChange={(e) => setFilterSubject(e.target.value)}>
            <option value="all">All Subjects (Average)</option>
            {subjects.map(subject => (
              <option key={subject} value={subject}>
                {subject.charAt(0).toUpperCase() + subject.slice(1)}
              </option>
            ))}
          </select>
        </div>

        <div className="filter-group">
          <label>Score Range:</label>
          <input
            type="number"
            min="0"
            max="100"
            value={filterScoreMin}
            onChange={(e) => setFilterScoreMin(Number(e.target.value))}
            placeholder="Min"
          />
          <input
            type="number"
            min="0"
            max="100"
            value={filterScoreMax}
            onChange={(e) => setFilterScoreMax(Number(e.target.value))}
            placeholder="Max"
          />
        </div>
      </div>

      <div className="table-wrapper">
        <table className="marks-table">
          <thead>
            <tr>
              <th onClick={() => handleSort('name')} className="sortable">
                Student Name {sortConfig.key === 'name' && (sortConfig.direction === 'asc' ? '↑' : '↓')}
              </th>
              {subjects.map(subject => (
                <th key={subject} onClick={() => handleSort(subject)} className="sortable">
                  {subject.charAt(0).toUpperCase() + subject.slice(1)} {sortConfig.key === subject && (sortConfig.direction === 'asc' ? '↑' : '↓')}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filteredAndSortedData.map(student => (
              <tr key={student.id}>
                <td>{student.name}</td>
                {subjects.map(subject => (
                  <td key={subject} className={`score-${getScoreGrade(student[subject])}`}>
                    {student[subject]}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
        {filteredAndSortedData.length === 0 && <p className="no-results">No students match the filters</p>}
      </div>
    </div>
  );
}

function getScoreGrade(score) {
  if (score >= 90) return 'excellent';
  if (score >= 80) return 'good';
  if (score >= 70) return 'average';
  return 'poor';
}

export default App;
