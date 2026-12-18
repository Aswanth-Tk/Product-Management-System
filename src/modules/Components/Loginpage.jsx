
import React, { useState } from 'react'
import { Button, Form } from 'react-bootstrap'
import { useNavigate } from 'react-router-dom'
import { ToastContainer, toast } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import { loginUser } from '../api/auth/loginApi'
import { useAuth } from '../../context/AuthContext'
const Loginpage = () => {
  const navigate = useNavigate()
  const { setUser } = useAuth()

  const [input, setinput] = useState({
    email: "",
    password: ""
  })

  const [loading, setLoading] = useState(false)

  const get = (i) => {
    setinput({
      ...input,
      [i.target.name]: i.target.value
    })
  }

  const handleLogin = async (e) => {
    e.preventDefault()

    if (!input.email.trim() || !input.password) {
      toast.error("Required fields are empty")
      return
    }

    try {
      setLoading(true)

      // Call login API
      const data = await loginUser(input)

      // Update AuthContext with logged-in user
      setUser(data.user)

      console.log("Logged in user:", data.user)

      toast.success("Login successful!")

      navigate("/products")

    } catch (error) {
      toast.error(error.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className='formpage'>
      <div className='login'>
        <Form className='form' onSubmit={handleLogin}>
          <h1 className='formhead'>LOGIN</h1>

          <Form.Group className="mb-3" controlId="formBasicEmail">
            <Form.Label>Email address</Form.Label>
            <Form.Control
              className='formplaceholder'
              type="email"
              placeholder="Enter email"
              onChange={get}
              name="email"
              value={input.email}
            />
          </Form.Group>

          <Form.Group className="mb-3" controlId="formBasicPassword">
            <Form.Label>Password</Form.Label>
            <Form.Control
              className='formplaceholder'
              type="password"
              placeholder="Password"
              onChange={get}
              name="password"
              value={input.password}
            />
          </Form.Group>

          <div className='text-center'>
            <Button
              className='formbutton'
              type="submit"
              disabled={loading}
            >
              {loading ? "Logging in..." : "Login"}
            </Button>
          </div>
        </Form>
      </div>

      <ToastContainer />
    </div>
  )
}

export default Loginpage
