
function UserCard({ name, age, avatarUrl, isAdmin }) {
  return (
    <div>
      <img src={avatarUrl} alt={name} width="100" />
      <h2>{name}</h2>
      <p>Age: {age}</p>
      {isAdmin && <p>Admin</p>}
    </div>
  );
}

function ProductPrice({ originalPrice, discountPercent }) {
  let newPrice = originalPrice - (originalPrice * discountPercent) / 100;

  return (
    <div>
      <p style={{ textDecoration: "line-through" }}>
        {originalPrice}$
      </p>
      <p style={{ color: "green" }}>{newPrice}$</p>
    </div>
  );
}

function ProfileGallery({ users }) {
  return (
    <div>
      {users.map((user) => (
        <UserCard
          key={user.id}
          name={user.name}
          age={user.age}
          avatarUrl={user.avatarUrl}
          isAdmin={user.isAdmin}
        />
      ))}
    </div>
  );
}

function RatingStars({ rating }) {
  let stars = "";

  for (let i = 1; i <= 5; i++) {
    if (i <= rating) {
      stars += "★";
    } else {
      stars += "☆";
    }
  }

  return <h2>{stars}</h2>;
}

function App() {
  const users = [
    {
      id: 1,
      name: "Luka",
      age: 15,
      avatarUrl: "https://i.pravatar.cc/150?img=1",
      isAdmin: true
    },
    {
      id: 2,
      name: "Giorgi",
      age: 16,
      avatarUrl: "https://i.pravatar.cc/150?img=2",
      isAdmin: false
    }
  ];

  return (
    <div>
      <UserCard
        name="Luka"
        age={15}
        avatarUrl="https://i.pravatar.cc/150?img=1"
        isAdmin={true}
      />

      <ProductPrice originalPrice={100} discountPercent={20} />

      <ProfileGallery users={users} />

      <RatingStars rating={3} />
    </div>
  );
}

export default App;
