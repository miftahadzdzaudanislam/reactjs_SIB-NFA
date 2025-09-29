import { useState } from "react";

const Contact = () => {
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        setSubmitted(true);

        e.target.reset();

        // sembunyikan alert setelah 3 detik
        setTimeout(() => setSubmitted(false), 3000);
    };

    return (
        <>
            <div className="container py-5 bg-secondary text-light rounded-4" id="contact">
                <div className="col-md-8 mx-auto">
                    <h3 className="mb-3 fw-bold">Contact Us</h3>

                    {submitted && (
                        <div className="alert alert-success alert-dismissible fade show" role="alert">
                            Pesanmu berhasil dikirim!
                            <button
                                type="button"
                                className="btn-close"
                                data-bs-dismiss="alert"
                                aria-label="Close"
                            ></button>
                        </div>
                    )}

                    <form className="needs-validation" onSubmit={handleSubmit}>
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