import React, {useState} from "react";
import { useNavigate } from "react-router-dom";
import Select from 'react-select';
import { useDispatch } from 'react-redux';
import { toast } from 'react-toastify';

import './Auth.css'
import { studentLogIn, studentSignUp } from "../../actions/auth";

const Student = () => {

    const navigate = useNavigate()
    const dispatch = useDispatch()

    const [name, setName] = useState('')
    const [enrollment, setEnrollment] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [hostel, setHostel] = useState('')
    const [selectedOption, setSelectedOption] = useState('')

    const handleStudentLogin = (e) => {
        e.preventDefault()
        dispatch(studentLogIn({ enrollment, password }, navigate))
    }

    const handleStudentRegister = (e) => {
        e.preventDefault();
        const isValidDomain = email.endsWith('@iiita.ac.in');
        if (!isValidDomain) {
            toast.error("Invalid email, please enter IIITA email Id")
            return;
        }
        dispatch(studentSignUp({ name, enrollment, email, password, hostel }, navigate))
    };
    
    const handleHostelChange = (selectedOption) => {
        setSelectedOption(selectedOption);
        setHostel(selectedOption.value);
    };
    const options = [
        { value: 'GH-1', label: 'GH-1' },
        { value: 'GH-2', label: 'GH-2' },
        { value: 'GH-3', label: 'GH-3' },
        { value: 'BH-1', label: 'BH-1' },
        { value: 'BH-2', label: 'BH-2' },
        { value: 'BH-3', label: 'BH-3' },
        { value: 'BH-4', label: 'BH-4' },
        { value: 'BH-5', label: 'BH-5' },
        { value: 'VH-1', label: 'VH-1' },
        { value: 'VH-2', label: 'VH-2' },
        { value: 'VH-3', label: 'VH-3' },
        { value: 'PHD-Scolar-Appartment', label: 'PHD-Scholar-Appartment' },
      ];

    return(
        <div className="person">
            <div className="bimage"></div>
            <div className="auth">
                <h1>Welcome</h1>
                <h2>Please login using your college credentials</h2>
            </div>
            <div className="auth-container">
                <div className="auth-container-2">
                    <p>Registered Student? Login Now</p>
                    <div className="auth-box">
                        <form className="auth-2" onSubmit={handleStudentLogin}>
                            <input type="text" placeholder="Enrollment Number" className="auth-inp uc" onChange={(e) => {setEnrollment(e.target.value.toUpperCase())}} required/>
                            <input type="password" placeholder="Password" className="auth-inp" onChange={(e) => {setPassword(e.target.value)}} required/>
                            <input type="submit" value="Login" className="auth-btn"/>
                        </form>
                    </div>
                </div>
                <div className="auth-container-2">
                    <p>Still didn't registered? Register Here</p>
                    <div className="auth-box">
                        <form className="auth-2" onSubmit={handleStudentRegister}>
                            <input type="text" placeholder="Full Name" className="auth-inp uc" onChange={(e) => {setName(e.target.value.toUpperCase())}} required/>
                            <input type="text" placeholder="Enrollment Number" className="auth-inp uc" onChange={(e) => {setEnrollment(e.target.value.toUpperCase())}} required/>
                            <input type="email" placeholder="Email Address (@iiita.ac.in)" className="auth-inp" onChange={(e) => {setEmail(e.target.value)}} required/>
                            <input type="password" placeholder="Password" className="auth-inp" onChange={(e) => {setPassword(e.target.value)}} required/>
                            <label htmlFor="hostel">Hostel No.
                                <Select 
                                value={selectedOption}
                                onChange={handleHostelChange}
                                options={options}
                                placeholder = "Select your hostels.."
                                required
                                styles={{
                                    control: (baseStyles, state) => ({
                                      ...baseStyles,
                                      border: 'none',
                                      borderBottom: 'solid',
                                      boxShadow: state.isFocused ? null : null,
                                      borderColor: state.isFocused ? 'grey' : 'red',
                                      "&:hover": {
                                        borderColor: state.isFocused ? "antiquewhite" : "antiquewhite"
                                      },
                                      backgroundColor: 'transparent'
                                    }),
                                    dropdownIndicator: (baseStyles, state) => ({
                                        ...baseStyles,
                                        color: 'antiquewhite',
                                        "&:hover": {
                                            color: 'aliceblue'
                                        },
                                    }),
                                    input: (baseStyles) => ({
                                        ...baseStyles, 
                                        color: 'antiquewhite',
                                    }),
                                    option: (baseStyles) => ({
                                        ...baseStyles, 
                                        backgroundColor: '#4F4F4F',
                                        "&:hover": {
                                            backgroundColor: 'rgba(0,0,0, 0.6);'
                                        }
                                    }),
                                    singleValue: (baseStyles) => ({
                                        ...baseStyles,
                                        color: 'antiquewhite'
                                    })
                                  }}
                                />
                            </label>
                            <input type="submit" value="Register" className="auth-btn"/>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Student