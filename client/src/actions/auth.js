import * as api from '../api'
import { setCurrentUser } from './currentUser'
import { toast } from 'react-toastify';

export const studentSignUp = (authData, navigate) => async (dispatch) => {
    try {
        const { data } = await api.studentSignUp(authData)
        dispatch({type: 'AUTH', data})
        dispatch(setCurrentUser(JSON.parse(localStorage.getItem('Profile'))))
        toast.success("Signed Up Succesfully")
        navigate('/StudentHomePage')
    } catch (error) {
        const message = error.response?.data?.message || "An error occurred. Please try again.";
        toast.error(message);
    }
}

export const studentLogIn = (authData, navigate) => async (dispatch) => {
    try {
        const { data } = await api.studentLogIn(authData)
        dispatch({type: 'AUTH', data})
        dispatch(setCurrentUser(JSON.parse(localStorage.getItem('Profile'))))
        navigate('/StudentHomePage')
    } catch (error) {
        toast.error("Invalid Credentials")
    }
}

export const wardenSignUp = (authData, navigate) => async (dispatch) => {
    try {
        const { data } = await api.wardenSignUp(authData)
        dispatch({type: 'AUTH', data})
        dispatch(setCurrentUser(JSON.parse(localStorage.getItem('Profile'))))
        toast.success("Signed Up Succesfully")
        navigate('/WardenHomePage')
    } catch (error) {
        const message = error.response?.data?.message || "An error occurred. Please try again.";
        toast.error(message);
    }
}

export const wardenLogIn = (authData, navigate) => async (dispatch) => {
    try {
        const { data } = await api.wardenLogIn(authData)
        dispatch({type: 'AUTH', data})
        dispatch(setCurrentUser(JSON.parse(localStorage.getItem('Profile'))))
        navigate('/WardenHomePage')
    } catch (error) {
        toast.error("Invalid Credentials")
    }
}