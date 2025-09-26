const Contact = () => {
    return (
        <>
            <div className="container py-5 bg-secondary text-light rounded-4" id="contact">
                <div className="col-md-8 mx-auto">
                    <h3 className="mb-3 fw-bold">Contact Us</h3>
                    <form className="needs-validation">
                        <div className="row g-3">
                            <div className="col-12">
                                <label htmlFor="name" className="form-label text-start d-block">
                                Name
                                </label>
                                <input
                                type="text"
                                className="form-control"
                                id="name"
                                placeholder="Your full name"
                                required
                                />
                            </div>
                            <div className="col-12">
                                <label htmlFor="email" className="form-label text-start d-block">
                                Email
                                </label>
                                <input
                                type="email"
                                className="form-control"
                                id="email"
                                placeholder="you@example.com"
                                required
                                />
                            </div>
                            <div className="col-12">
                                <label htmlFor="message" className="form-label text-start d-block">
                                Message
                                </label>
                                <textarea
                                className="form-control"
                                id="message"
                                rows="5"
                                placeholder="Write your message here..."
                                required
                                ></textarea>
                            </div>
                        </div>
                        <hr className="my-4" />
                        <button className="w-100 btn btn-primary btn-lg" type="submit">
                            Send Message
                        </button>
                    </form>
                </div>
            </div>
        </>
    )
}

export default Contact;