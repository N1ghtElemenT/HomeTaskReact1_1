import './App.css'
import Card from "./components/Card"

const App = () => {
  const products = [
    {
      image: "/img/book1.jpg",
      title: "Javascript для дітей - Морґан Нік (9786176794790)",
      price: 896
    },
    {
      image: "/img/book2.jpg",
      title: "Перші кроки програмування мовою Java (9786170992598)",
      price: 90
    },
    {
      image: "/img/book3.jpg",
      title: "Python. Справочник програміста",
      price: 690
    }
  ];

  return (
    <div className="cards-row">
      {products.map((item, index) => (
        <Card
          key={index}
          image={item.image}
          title={item.title}
          price={item.price}
        />
      ))}
    </div>
  );
};

export default App;
