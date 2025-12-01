import { Row ,Col } from "react-bootstrap";

export default function DatesCount({ person }) {
  return (
    <Row className="justify-content-center mt-4">
      <Col sm={8} md={8} className="text-center">
        <p className="lead">You have {person.length} appointment today.</p>
      </Col>
    </Row>
  )
}
