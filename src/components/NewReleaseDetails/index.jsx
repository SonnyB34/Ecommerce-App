import Card from 'react-bootstrap/Card';
import starfilled from '../../assets/starfilled.png';
import './index.css';
import { useParams } from 'react-router';
import Badge from 'react-bootstrap/Badge';
import ListGroup from 'react-bootstrap/ListGroup';
import Button from 'react-bootstrap/Button';

function NewReleaseDetails({ newreleases, shoppingCart, setShoppingCart }) {
  const { id } = useParams();

  const newrelease = newreleases.find((n) => n.id == id);

  if (!newrelease) {
    return <p className="lead">New release not found</p>;
  }

  return (
    <div>
      <Card className="d-flex flex-row align-items-center">
        <Card.Img
          variant="top"
          src={newrelease.images[0]}
          className="newrelease-details-img"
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
            <Card.Text>{newrelease.description}</Card.Text>
            <Card.Text className="badge text-bg-secondary">
              {newrelease.warrantyInformation}
            </Card.Text>
            <Card.Text className="mb-3">
              {newrelease.shippingInformation} | {newrelease.returnPolicy}
            </Card.Text>
          </div>
           <Button className="btn btn-warning add-cart-btn rounded-pill" onClick={() => setShoppingCart([...shoppingCart, newrelease.id])}>{shoppingCart.includes(newrelease.id) ? 'Added to cart' : 'Add to cart'}</Button>
          <ListGroup as="ol" className="mt-3 w-100">
            <p className='fw-bold mb-0'>Reviews/Ratings ({newrelease.reviews.length})</p>
            {newrelease.reviews.map((ne, index) => (
              <ListGroup.Item
                as="li"
                className="d-flex justify-content-between align-items-start"
                key={index}>
                <div className="ms-2 me-auto">
                  <div className="fw-bold">{ne.reviewerName}</div>
                  {ne.comment}
                </div>
                <Badge bg="warning" pill>
                  {ne.rating} <img src={starfilled} width={15} key={index} />
                </Badge>
              </ListGroup.Item>
            ))}
          </ListGroup>
        </Card.Body>
      </Card>
    </div>
  );
}

export default NewReleaseDetails;
