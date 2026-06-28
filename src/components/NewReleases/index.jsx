import Card from 'react-bootstrap/Card';
import starfilled from '../../assets/starfilled.png'
import './index.css'
import { Link } from 'react-router';
import {Button} from 'react-bootstrap';


function NewReleases({ newreleases, shoppingCart, setShoppingCart }) {
  return (
    <div>
      {newreleases.map(newrelease => (
       <Card className="d-flex flex-row mt-3" key={newrelease.id}>
      <Card.Img variant="top" src={newrelease.thumbnail}
      className='newrelease-img' />
      <Card.Body className="d-flex flex-column justify-content-between">
        <div>
        <Card.Title>{newrelease.title}</Card.Title>
        <Card.Text>
          {Math.round(newrelease.rating)}
          {' '}
          {[...new Array(Math.round(newrelease.rating))].map((star, index) => (
            <img src={starfilled} width={15} key={index} />
          ))}
          {' '}
          ({newrelease.reviews.length})</Card.Text>
          <Card.Text>
             <span className="fs-3">
             ${newrelease.price}</span>
             {' '}
              ({newrelease.discountPercentage}% off)
          </Card.Text>
          <Card.Text className="badge text-bg-secondary">
            {newrelease.warrantyInformation}
          </Card.Text>
          <Card.Text className="mb-4">
            {newrelease.shippingInformation} | {newrelease.returnPolicy}
          </Card.Text>
        </div>
          <Link to={`/newrelease-details/${newrelease.id}`} className="btn btn-dark view-details-btn rounded-pill mb-3">View details</Link>
          <Button className="btn btn-warning add-cart-btn rounded-pill" onClick={() => setShoppingCart([...shoppingCart, newrelease.id])}>{shoppingCart.includes(newrelease.id) ? 'Added to cart' : 'Add to cart'}</Button>
      </Card.Body>
    </Card>
      ))}
    </div>
  );
}

export default NewReleases;
