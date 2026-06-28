import Card from 'react-bootstrap/Card';
import starfilled from '../../assets/starfilled.png';
import './index.css';
import { Button } from 'react-bootstrap';

function ShoppingCart({ newreleases, shoppingCart, setShoppingCart }) {
  const shoppingCartNewReleases = newreleases.filter((n) =>
    shoppingCart.includes(n.id),
  );

  function handleCartRemove(shoppingCartId) {
    let updatedshoppingCart = shoppingCart.filter(
      (scid) => scid != shoppingCartId,
    );
    setShoppingCart(updatedshoppingCart);
  }

  return (
    <div>
      <h2>Shopping Cart ({shoppingCart.length} items)</h2>
      {shoppingCartNewReleases.map((newrelease) => (
        <Card className="d-flex flex-row mt-3" key={newrelease.id}>
          <Card.Img
            variant="top"
            src={newrelease.thumbnail}
            className="newrelease-img"
          />
          <Card.Body className="d-flex flex-column justify-content-between">
            <div>
              <Card.Title>{newrelease.title}</Card.Title>
              <Card.Text>
                {Math.round(newrelease.rating)}{' '}
                {[...new Array(Math.round(newrelease.rating))].map(
                  (star, index) => (
                    <img src={starfilled} width={15} key={index} />
                  ),
                )}{' '}
                ({newrelease.reviews.length})
              </Card.Text>
              <Card.Text>
                <span className="fs-3">${newrelease.price}</span> (
                {newrelease.discountPercentage}% off)
              </Card.Text>
              <Card.Text className="badge text-bg-secondary">
                {newrelease.warrantyInformation}
              </Card.Text>
              <Card.Text className="mb-4">
                {newrelease.shippingInformation} | {newrelease.returnPolicy}
              </Card.Text>
            </div>
            <Button
              className="btn btn-danger add-cart-btn rounded-pill"
              onClick={() => handleCartRemove(newrelease.id)}>
              Remove from cart
            </Button>
          </Card.Body>
        </Card>
      ))}
    </div>
  );
}

export default ShoppingCart;
