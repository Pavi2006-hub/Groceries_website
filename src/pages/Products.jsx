import products from "../data/products";

function Products() {
  return (
    <div style={{ padding: "20px" }}>
      <h2>Our Products</h2>
      {products.map((item) => (
        <div key={item.id}>
          <h3>{item.name}</h3>
          <p>₹{item.price}</p>
          <button>Add to Cart</button>
          <hr />
        </div>
      ))}
    </div>
  );
}

export default Products;