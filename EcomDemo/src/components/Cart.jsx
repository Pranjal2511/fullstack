export default function Cart({ totalAmount, cart, removeProduct }) {
  return (
    <div className="a">
      <h2>Cart :</h2>

      {cart.map((item, index) => (
        <div key={index}>
          <button onClick={() => removeProduct(index)}>
          </button>
        </div>
      ))}

      <h3>Total amount : {totalAmount}</h3>
    </div>
  );
}