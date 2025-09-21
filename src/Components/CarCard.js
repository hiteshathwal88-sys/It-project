export default function CarCard({ car }) {
  return (
    <div style={{ border: "1px solid #ddd", borderRadius: "10px", padding: "10px", margin: "10px", width: "250px", textAlign: "center" }}>
      <img src={car.image} alt={car.name} style={{ width: "100%", height: "150px", objectFit: "cover", borderRadius: "10px" }} />
      <h3>{car.name}</h3>
      <p>Price: {car.price}</p>
    </div>
  );
}
