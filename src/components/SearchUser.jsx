import { useEffect, useState } from "react";

const SearchUserList = () => {
  const [users, setUsers] = useState([]);       
  const [search, setSearch] = useState("");     
  const [loading, setLoading] = useState(true);  

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const res = await fetch("https://jsonplaceholder.typicode.com/users");
        const data = await res.json();
        setUsers(data);
      } catch (error) {
        console.error("Error fetching users:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  // Filter users based on search input
  const filteredUsers = users.filter((user) =>
    user.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="flex flex-col items-center min-h-screen bg-gray-100 py-10 px-4">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">User Search</h1>

      {/* Search Input */}
      <input
        type="text"
        placeholder="Search users..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full max-w-md p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400 mb-6"
      />

      {/* User List */}
      {loading ? (
        <p className="text-gray-600">Loading users...</p>
      ) : filteredUsers.length > 0 ? (
        <ul className="w-full max-w-md bg-white shadow-md rounded-lg divide-y divide-gray-200">
          {filteredUsers.map((user) => (
            <li
              key={user.id}
              className="p-4 hover:bg-gray-50 transition"
            >
              <p className="text-lg font-medium text-gray-800">{user.name}</p>
              <p className="text-sm text-gray-600">{user.email}</p>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-gray-600">No users found.</p>
      )}
    </div>
  );
};

export default SearchUserList;
