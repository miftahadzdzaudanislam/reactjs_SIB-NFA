const Team = () => {
    return (
        <>
            <div className="container-fluid px-4 py-5" id="team">
                <h2 className="pb-2 border-bottom fw-bold">My Teams</h2>

                <div className="row row-cols-1 row-cols-lg-3 align-items-stretch g-4 py-5">
                    <div className="col">
                        <div className="card h-100 overflow-hidden rounded-4 shadow-lg pb-0">
                        <img
                            src="./img/teams/kobo.jpg"
                            alt="Kobo Kanaeru"
                            className="card-img-top w-100 rounded-top-4"
                            style={{
                                objectFit: "cover",
                                height: "100%"
                            }}
                        />
                        <div className="card-body d-flex flex-column p-3">
                            <ul className="d-flex list-unstyled mt-auto">
                            <li className="me-auto mt-2">
                                <a
                                href="#"
                                className="text-dark text-decoration-none align-items-center"
                                >
                                <i className="fa-brands fa-instagram fa-2xl"></i>
                                </a>
                            </li>
                            <li className="d-flex align-items-center mt-1">
                                <svg
                                className="bi me-2"
                                width="1em"
                                height="1em"
                                role="img"
                                aria-label="Location"
                                >
                                <use xlinkHref="#geo-fill"></use>
                                </svg>
                                <small className="fw-semibold h6">
                                    Kobo Kanaeru <br /> Product Manager
                                </small>
                            </li>
                            </ul>
                        </div>
                        </div>
                    </div>

                    <div className="col">
                        <div className="card h-100 overflow-hidden rounded-4 shadow-lg pb-0">
                        <img
                            src="./img/teams/echi.jpg"
                            alt="Kobo Kanaeru"
                            className="card-img-top w-100 rounded-top-4"
                            style={{
                                objectFit: "cover",
                                height: "100%"
                            }}
                        />
                        <div className="card-body d-flex flex-column p-3">
                            <ul className="d-flex list-unstyled mt-auto">
                            <li className="me-auto mt-2">
                                <a
                                href="#"
                                className="text-dark text-decoration-none align-items-center"
                                >
                                <i className="fa-brands fa-instagram fa-2xl"></i>
                                </a>
                            </li>
                            <li className="d-flex align-items-center mt-1">
                                <svg
                                className="bi me-2"
                                width="1em"
                                height="1em"
                                role="img"
                                aria-label="Location"
                                >
                                <use xlinkHref="#geo-fill"></use>
                                </svg>
                                <small className="fw-semibold h6">
                                    Elaine Celestia <br /> Developer
                                </small>
                            </li>
                            </ul>
                        </div>
                        </div>
                    </div>

                    <div className="col">
                        <div className="card h-100 overflow-hidden rounded-4 shadow-lg pb-0">
                        <img
                            src="./img/teams/zeta.jpg"
                            alt="Kobo Kanaeru"
                            className="card-img-top w-100 rounded-top-4"
                            style={{
                                objectFit: "cover",
                                height: "100%"
                            }}
                        />
                        <div className="card-body d-flex flex-column p-3">
                            <ul className="d-flex list-unstyled mt-auto">
                            <li className="me-auto mt-2">
                                <a
                                href="#"
                                className="text-dark text-decoration-none align-items-center"
                                >
                                <i className="fa-brands fa-instagram fa-2xl"></i>
                                </a>
                            </li>
                            <li className="d-flex align-items-center mt-1">
                                <svg
                                className="bi me-2"
                                width="1em"
                                height="1em"
                                role="img"
                                aria-label="Location"
                                >
                                <use xlinkHref="#geo-fill"></use>
                                </svg>
                                <small className="fw-semibold h6">
                                    Vestia Zeta <br /> Marketing
                                </small>
                            </li>
                            </ul>
                        </div>
                    </div>
                </div>

                </div>
            </div>
        </>
    )
}

export default Team;