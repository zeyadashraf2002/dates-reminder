import { Col, Row } from "react-bootstrap";

export default function Person({ person }) {
    return (
        <Row className="justify-content-center mt-4">
            <Col sm={8} md={8}>
                <div className="rectangle">
                    {person.length ? (
                        person.map((p) => (
                            <div key={p.id} className="person-row">
                                <img className="img-avatar" src={p.imgSrc} alt="img-person" />

                                <div className="content">
                                    <h5 className="name mb-1">{p.name}</h5>
                                    <p className="date mb-1">{p.date}</p>
                                </div>
                            </div>
                        ))
                    ) : (
                        <div className="no-birthdays">
                            <p>No appointment Today </p>
                        </div>

                    )}
                </div>

            </Col>
        </Row>
    )
}
