import CarCard from "../Components/CarCard";
import car1 from "../images/WhatsApp Image 2025-09-18 at 1.53.49 PM.jpeg";
import car2 from "../images/WhatsApp Image 2025-09-18 at 1.53.50 PM.jpeg";
import car3 from "../images/WhatsApp Image 2025-09-18 at 1.53.50 PM (1).jpeg";
import car4 from "../images/WhatsApp Image 2025-09-18 at 1.53.51 PM.jpeg";

const carsData = [
  { id: 1, name: "BMW X5", price: 50000, image: car1 },
  { id: 2, name: "Audi A6", price: 45000, image: car2 },
  { id: 3, name: "Maybach GLB400", price: 48000, image: car3 },
  { id: 4, name: "Defender", price: 70000, image: car4 },
];

export default function Cars() {
  return (
    <div className="cars-container" style={{ padding: "20px" }}>
      <h2>Available Cars</h2>
      <div className="car-grid">
        {carsData.map(car => <CarCard key={car.id} car={car} />)}
      </div>
    </div>
  );
}
