import { Button, Col, Row } from "react-bootstrap"

const Buttnss = ({ onDelete , onView}) => {
  return (
    <Row className="justify-content-center mt-4">
      <Col className="d-flex gap-3 justify-content-center">
        <Button variant="success" size="lg" onClick={onView}>
          view  all Dates
        </Button>

        <Button 
          variant="danger" 
          size="lg" 
          onClick={onDelete}
        >
          Delete All Dates
        </Button>
      </Col>
    </Row>
  )
}

export default Buttnss
