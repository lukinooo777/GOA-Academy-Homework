
import "./App.css";

// 2) UserStatus
function UserStatus({ isOnline }) {
  return (
    <div>
      {isOnline === true ? (
        <p style={{ color: "green" }}>მომხმარებელი არის Online</p>
      ) : (
        <p style={{ color: "red" }}>მომხმარებელი არის Offline</p>
      )}
    </div>
  );
}

// 3) ProductCard
function ProductCard({ title, price, hasDiscount }) {
  return (
    <div>
      <h2>{title}</h2>
      <p>
        Price: {price}$
        {hasDiscount && <span style={{ color: "green" }}> Sale!</span>}
      </p>
    </div>
  );
}

// 4) UserList
function UserList({ users }) {
  return (
    <ul>
      {users.map((user) => (
        <li key={user.id}>
          <img src={user.avatar} alt={user.name} />
          {user.name}
        </li>
      ))}
    </ul>
  );
}

// 5) AlertButton
function AlertButton({ message, buttonText }) {
  return (
    <button onClick={() => alert(message)}>
      {buttonText}
    </button>
  );
}

// 6) Avatar
function Avatar({ image }) {
  return <img src={image} alt="User Avatar" />;
}

function UserInfo({ name, email }) {
  return (
    <div>
      <h2>{name}</h2>
      <p>{email}</p>
    </div>
  );
}

function UserProfile() {
  return (
    <div>
      <Avatar image="https://via.placeholder.com/100" />
      <UserInfo name="Luka" email="luka@gmail.com" />
    </div>
  );
}

// 7) PriceTag
function PriceTag({ price }) {
  return <span>{price}$</span>;
}

function ProductCard2() {
  return (
    <div>
      <h2>Phone</h2>
      <PriceTag price={500} />
    </div>
  );
}

// მთავარი App
function App() {
  const users = [
    { id: 1, name: "გიორგი", avatar: "https://via.placeholder.com/50" },
    { id: 2, name: "ნინო", avatar: "https://via.placeholder.com/50" },
    { id: 3, name: "ანა", avatar: "https://via.placeholder.com/50" }
  ];

  return (
    <div className="container">
      <h1>React Tasks</h1>

      <h2>2. User Status</h2>
      <UserStatus isOnline={true} />
      <UserStatus isOnline={false} />

      <h2>3. Product Card</h2>
      <ProductCard title="Laptop" price={1000} hasDiscount={true} />
      <ProductCard title="Phone" price={500} hasDiscount={false} />

      <h2>4. User List</h2>
      <UserList users={users} />

      <h2>5. Alert Button</h2>
      <AlertButton message="Hello Luka!" buttonText="Click Me" />

      <h2>6. User Profile</h2>
      <UserProfile />

      <h2>7. Price Tag</h2>
      <ProductCard2 />
    </div>
  );
}

export default App;
