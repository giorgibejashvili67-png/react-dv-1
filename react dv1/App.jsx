import "./App.css";

const data = [
  {
    id: 1,
    firstname: "Molly",
    lastname: "Begbie",
    email: "mbegbie0@parallels.com",
    gender: "Non-binary",
    age: 12,
  },
  {
    id: 2,
    firstname: "Mayer",
    lastname: "Kuhnke",
    email: "mkuhnke1@myspace.com",
    gender: "Agender",
    age: 39,
  },
  {
    id: 3,
    firstname: "Susy",
    lastname: "Kyneton",
    email: "skyneton2@buzzfeed.com",
    gender: "Male",
    age: 36,
  },
  {
    id: 4,
    firstname: "Raquela",
    lastname: "Littlefield",
    email: "rlittlefield3@google.co.uk",
    gender: "Genderqueer",
    age: 69,
  },
];

function App() {
  return (
    <div className="container">
      <h1>Users</h1>

      <div className="cards">
        {data.map((user) => (
          <div className="card" key={user.id}>
            <h2>
              {user.firstname} {user.lastname}
            </h2>
            <p><strong>Age:</strong> {user.age}</p>
            <p><strong>Gender:</strong> {user.gender}</p>
            <p><strong>Email:</strong> {user.email}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
