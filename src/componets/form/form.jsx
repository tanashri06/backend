import React from "react";
import { useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import "./form.css";

const Register = () =>
{
    const [ formData, setFormData ] = useState( {
        username: "",
        email: "",
        password: "",
        confirmPassword: "",
        agreeTerms: true,
    } );

    const handleChange = ( e ) =>
    {
        const { name, value, type, checked } = e.target;

        setFormData( {
            ...formData,
            [ name ]: type === "checkbox" ? checked : value,
        } );
    };

    const handleSubmit = async ( e ) =>
    {
        e.preventDefault();

        try
        {
            const response = await axios.post(
                "http://localhost:8080/api/users",
                formData,
            );

            //   alert("User Created Successfully");
            toast.success( "User Created Successfully" );

            console.log( response.data );

            setFormData( {
                username: "",
                email: "",
                password: "",
                confirmPassword: "",
                agreeTerms: false,
            } );
        } catch ( error )
        {
            console.log( error );
            //   alert("Error Creating User");
            toast.error( "Error Creating User" );
        }
    };

    return (
        <>
            <div className="formdiv">
                <h2>Register User</h2>

                <form onSubmit={ handleSubmit }>
                    <input
                        type="text"
                        name="username"
                        placeholder="Enter Username"
                        value={ formData.username }
                        onChange={ handleChange }
                    />

                    <br />
                    <br />

                    <input
                        type="email"
                        name="email"
                        placeholder="Enter Email"
                        value={ formData.email }
                        onChange={ handleChange }
                    />

                    <br />
                    <br />

                    <input
                        type="password"
                        name="password"
                        placeholder="Enter Password"
                        value={ formData.password }
                        onChange={ handleChange }
                    />

                    <br />
                    <br />

                    <input
                        type="password"
                        name="confirmPassword"
                        placeholder="Confirm Password"
                        value={ formData.confirmPassword }
                        onChange={ handleChange }
                    />

                    <br />
                    <br />

                    <label>
                        <input
                            type="checkbox"
                            name="agreeTerms"
                            checked={ formData.agreeTerms }
                            onChange={ handleChange }
                        />
                        Agree Terms & Conditions
                    </label>

                    <br />
                    <br />

                    <button type="submit">Register</button>
                </form>
            </div>
        </>
    );
};

export default Register;
