import React, {useState} from "react";
import { useNavigate } from "react-router-dom";
import Select from 'react-select'
import { useDispatch } from 'react-redux';
import { toast } from 'react-toastify';

import "./Auth.css"
import { wardenLogIn, wardenSignUp } from "../../actions/auth";

const Warden = () => {

    const navigate = useNavigate()
    const dispatch = useDispatch()

    const [name, setName] = useState('')
    const [employee, setEmployee] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [hostel, setHostel] = useState([''])
    const [selectedOption, setSelectedOption] = useState('')

    const handleWardenLogin = (e) => {
        e.preventDefault()
        dispatch(wardenLogIn({ employee, password }, navigate))
    }

    const handleWardenRegister = (e) => {
        e.preventDefault()
        const isValidDomain = email.endsWith('@iiita.ac.in');
        if (!isValidDomain) {
            toast.error("Invalid email, please enter IIITA email Id")
            return;
        }
        dispatch(wardenSignUp({ name, employee, email, password, hostel}, navigate))
    }

    const handleHostelChange = (selectedOptions) => {
        setSelectedOption(selectedOptions);
        const selectedHostels = selectedOptions.map(option => option.value);
        setHostel(selectedHostels);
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
                    <p>Already Registered? Login Now</p>
                    <div className="auth-box">
                        <form className="auth-2" onSubmit={handleWardenLogin}>
                            <input type="text" placeholder="Employee Number" className="auth-inp uc" onChange={(e) => {setEmployee(e.target.value.toUpperCase())}} required/>
                            <input type="password" placeholder="Password" className="auth-inp" onChange={(e) => {setPassword(e.target.value)}} required/>
                            <input type="submit" value="Login" className="auth-btn"/>
                        </form>
                    </div>
                </div>
                <div className="auth-container-2">
                    <p>Still didn't registered? Register Here</p>
                    <div className="auth-box">
                        <form className="auth-2" onSubmit={handleWardenRegister}>
                            <input type="text" placeholder="Full Name" className="auth-inp uc" onChange={(e) => {setName(e.target.value.toUpperCase())}} required/>
                            <input type="text" placeholder="Employee Number" className="auth-inp uc" onChange={(e) => {setEmployee(e.target.value.toUpperCase())}} required/>
                            <input type="email" placeholder="Email Address (@iiita.ac.in)" className="auth-inp" onChange={(e) => {setEmail(e.target.value)}} required/>
                            <input type="password" placeholder="Password" className="auth-inp" onChange={(e) => {setPassword(e.target.value)}} required/>
                            <label htmlFor="hostel">Hostel No.
                                <Select 
                                value={selectedOption}
                                onChange={handleHostelChange}
                                options={options}
                                isMulti
                                isSearchable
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
                                            dropdownIndicator: (baseStyles) => ({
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
                                            multiValue: (baseStyles) => ({
                                                ...baseStyles,
                                                color: 'black'
                                            }),
                                            clearIndicator: (baseStyles) => ({
                                                ...baseStyles,
                                                color: 'antiquewhite',
                                                "&:hover": {
                                                    color: 'red',
                                                }
                                            }), 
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

export default Warden