import React from 'react';
import { LOGIN_ROUTE } from '../constant/FormRouter';
import { Link } from 'react-router-dom';
import { useFormik } from 'formik';
import { registerSchema } from '../constant/ValidationSchema';

function Register(props) {
    document.title="Register Page";

    const formik = useFormik({
        initialValues: {
            name: "",
            email: "",
            password: "",
            confirmPassword: ""
        },
        validationSchema: registerSchema,
        onSubmit: (values) => {
            console.log(values);
        }
    });

    return (
        <div className='container mt-5'>
            <div className="row justify-content-center">
                <div className="col-6">
                    <div className="card">
                        <div className="card-header">
                            <h2 className='text-center'>Sign Up</h2>
                        </div>
                        <div className="card-body">
                            <form action="" onSubmit={formik.handleSubmit}>
                                <div className="form-group mb-2">
                                    <label htmlFor="name" className="form-label">Name</label>
                                    <input type="text" id="name" name="name"
                                        className={`form-control ${formik.touched.name && formik.errors.name ? "is-invalid" : ""}`}
                                        onChange={formik.handleChange}
                                        onBlur={formik.handleBlur}
                                        value={formik.values.name} />
                                    {formik.touched.name && (<p className='invalid-feedback'>{formik.errors.name}</p>)}
                                </div>
                                <div className="form-group mb-2">
                                    <label htmlFor="email" className="form-label">Email Address</label>
                                    <input type="text" id="email" name="email"
                                        onChange={formik.handleChange}
                                        onBlur={formik.handleBlur}
                                        value={formik.values.email}
                                        className={`form-control ${formik.touched.email && formik.errors.email ? "is-invalid" : ""}`} />
                                    {formik.touched.email && (<p className='invalid-feedback'>{formik.errors.email}</p>)}
                                </div>
                                <div className="form-group mb-2">
                                    <label htmlFor="password" className="form-label">Password</label>
                                    <input type="password" id="password" name="password"
                                        onChange={formik.handleChange}
                                        onBlur={formik.handleBlur}
                                        value={formik.values.password}
                                        className={`form-control ${formik.touched.password && formik.errors.password ? "is-invalid" : ""}`} />
                                    {formik.errors.password && formik.touched.password && (<p className='invalid-feedback'>{formik.errors.password}</p>)}
                                </div>
                                <div className="form-group mb-3">
                                    <label htmlFor="confirmPassword" className="form-label">Confirm Password</label>
                                    <input type="password" name="confirmPassword"
                                        onChange={formik.handleChange}
                                        onBlur={formik.handleBlur}
                                        value={formik.values.confirmPassword}
                                        className={`form-control ${formik.touched.confirmPassword && formik.errors.confirmPassword ? "is-invalid" : ""}`} />
                                    {formik.errors.confirmPassword && formik.touched.confirmPassword && (<p className='invalid-feedback'>{formik.errors.confirmPassword}</p>)}
                                </div>
                                <div className="text-center">
                                    <button type="submit" className='btn btn-dark w-25'>Submit</button>
                                </div>
                                <p className="text-center mt-3">
                                    Already have account?
                                    <Link to={LOGIN_ROUTE}> Sign in</Link>
                                </p>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Register;