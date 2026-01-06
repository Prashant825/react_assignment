import './App.css';
import axiosInstance from './api/axiosInstance';
import { useState, useEffect, useMemo } from 'react';

function App() {
  const [userData, setUserData] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null)

  const userdata = async () => {
    setIsLoading(true);
    try {
      const user_response = await axiosInstance.get('/users')


      if (user_response) {
        setIsLoading(false);
        console.log(user_response?.data);
        setUserData(user_response?.data)
      }
    } catch (error) {
      setError(error);
      console.log("Api response error:", error);
    }
  }

  useEffect(() => {
    userdata();
  }, [])

  // 2. Filter data based on search term
  const filteredUsers = useMemo(() => {
    if (!searchTerm) {
      return userData; // Show all data if no search term
    }
    const lowerCaseSearch = searchTerm.toLowerCase();
    return userData.filter(user =>
      user.name.toLowerCase().includes(lowerCaseSearch) ||
      user.username.toLowerCase().includes(lowerCaseSearch) ||
      user.email.toLowerCase().includes(lowerCaseSearch)
      // user.address.toLowerCase().includes(lowerCaseSearch)
    );
  }, [userData, searchTerm]);

  if (isLoading) return <p>Loading users...</p>;
  if (error) return <p>Error: {error}</p>;
  return (
    <>
      <div className="user-table-container">
        <h1>User Data</h1>

        {/* Search Input Field */}
        <div style={{marginBottom: 20}} className="search-container">
          <label htmlFor="user-search">Search Users: </label><br/>
          <input
          style={{height: 30, width: 200}}
            id="user-search"
            type="text"
            placeholder="Search by name, email, or address..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          
        </div>

        {/* Data Table */}
        {filteredUsers.length > 0 ? (
          <table  border={1} className="user-table">
            <thead>
              <tr>
                <th style={{padding: 10}}>Name</th>
                <th>Username</th>
                <th>Email</th>
                <th>Address</th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers.map((user) => (
                <tr key={user.id} >
                  <td style={{padding: 10}}>{user.name}</td>
                  <td>{user.username}</td>
                  <td>{user.email}</td>
                  <td>{user.address?.city}</td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p>No users found matching your criteria.</p>
        )}
      </div>
    </>
  );
}

export default App;
