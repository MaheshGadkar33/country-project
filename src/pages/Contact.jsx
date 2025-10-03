import React from 'react'

const Contact = () => {
    const handleFormSubmit = (formData) => {
        console.log(formData.entries())
        const formInputData = Object.fromEntries(formData.entries())
        console.log(formInputData)
    }
    return (
        <section className='section-contact'>
            <h2 className='container-title'>
                Contact Us
            </h2>
            <div className="contact-wrapper container">
                <form action={handleFormSubmit} >
                    <input type="text"
                        className='form-control' required autoComplete='false'
                        placeholder='Enter your name'
                        name="UserName" />
                    <input type='email'
                        placeholder='Enter your email'
                        required
                        name='email'
                        className='form-control'
                        autoComplete='false' />
                    <textarea name="message"
                        className='form-control'
                        rows="10"
                        placeholder='Enter your message'
                        required
                        autoComplete='false'></textarea>

                    <button type="submit">send</button>
                </form>
            </div>
        </section>
    )
}

export default Contact