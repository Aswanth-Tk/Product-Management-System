
import React, { useEffect, useState } from 'react'
import {
  Container,
  Card,
  Table,
  Badge,
  Spinner,
  Alert,
  Button,
  Modal,
  Form
} from 'react-bootstrap'
import { API_URL } from '../utils/api'
import { ToastContainer, toast } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'

const Users = () => {
  const navigate = useNavigate()
const { user, loading: authLoading } = useAuth()

useEffect(() => {
  if (!authLoading) {
    if (!user) {
      navigate('/')
    } else if (user.role !== 'admin') {
      navigate('/products')
    }
  }
}, [user, authLoading, navigate])
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  const [showModal, setShowModal] = useState(false)
  const [creating, setCreating] = useState(false)

  const [input, setInput] = useState({
    name: "",
    email: "",
    password: ""
  })

  // Fetch users
  const fetchUsers = async () => {
    try {
      setLoading(true)

      const response = await fetch(`${API_URL}/api/admin/users`, {
        method: "GET",
        credentials: "include",
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || "Failed to fetch users")
      }

      setUsers(data.users)
      setError("")
    } catch (error) {
      setError(error.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchUsers()
  }, [])

  // Handle input changes
  const handleChange = (e) => {
    setInput({
      ...input,
      [e.target.name]: e.target.value
    })
  }

  // Create user
  const handleCreateUser = async (e) => {
    e.preventDefault()

    if (!input.name.trim() || !input.email.trim() || !input.password) {
      toast.error("All fields are required")
      return
    }

    try {
      setCreating(true)

      const response = await fetch(`${API_URL}/api/admin/users`, {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(input)
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || "Failed to create user")
      }

      toast.success("User created successfully!")

      setInput({
        name: "",
        email: "",
        password: ""
      })

      setShowModal(false)

      // Refresh users list
      await fetchUsers()

    } catch (error) {
      toast.error(error.message)
    } finally {
      setCreating(false)
    }
  }
  if (authLoading || !user || user.role !== 'admin') {
  return <p>Checking permissions...</p>
}

  return (
    
    <Container fluid className="p-4" style={{ backgroundColor: "#f5f7fb", minHeight: "100vh" }}>

      {/* Page Header */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2 className="fw-bold mb-1">User Management</h2>
          <p className="text-muted mb-0">
            Manage and view all registered users
          </p>
        </div>

        <Button
          variant="primary"
          onClick={() => setShowModal(true)}
        >
          + Create User
        </Button>
      </div>

      {/* Users Count */}
      <Card className="border-0 shadow-sm mb-4" style={{ maxWidth: "250px" }}>
        <Card.Body>
          <p className="text-muted mb-2">Total Users</p>
          <h2 className="fw-bold mb-0">{users.length}</h2>
        </Card.Body>
      </Card>

      {/* Users Table */}
      <Card className="border-0 shadow-sm">
        <Card.Body className="p-0">

          <div className="p-3 border-bottom">
            <h5 className="fw-semibold mb-0">All Users</h5>
          </div>

          {loading ? (
            <div className="text-center p-5">
              <Spinner animation="border" variant="primary" />
              <p className="text-muted mt-2">Loading users...</p>
            </div>
          ) : error ? (
            <Alert variant="danger" className="m-3">
              {error}
            </Alert>
          ) : users.length === 0 ? (
            <div className="text-center p-5 text-muted">
              No users found.
            </div>
          ) : (
            <Table responsive hover className="mb-0 align-middle">
              <thead className="table-light">
                <tr>
                  <th className="p-3">#</th>
                  <th>Name</th>
                  <th>Email Address</th>
                  <th>Role</th>
                </tr>
              </thead>

              <tbody>
                {users.map((user, index) => (
                  <tr key={user._id}>
                    <td className="p-3 text-muted">{index + 1}</td>
                    <td className="fw-semibold">{user.name}</td>
                    <td className="text-muted">{user.email}</td>
                    <td>
                      <Badge
                        bg={user.role === "admin" ? "primary" : "success"}
                        className="px-3 py-2"
                      >
                        {user.role}
                      </Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>
          )}

        </Card.Body>
      </Card>

      {/* Create User Modal */}
      <Modal
        show={showModal}
        onHide={() => !creating && setShowModal(false)}
        centered
      >
        <Form onSubmit={handleCreateUser}>
          <Modal.Header closeButton>
            <Modal.Title>Create New User</Modal.Title>
          </Modal.Header>

          <Modal.Body>
            <Form.Group className="mb-3">
              <Form.Label>Name</Form.Label>
              <Form.Control
                type="text"
                name="name"
                placeholder="Enter name"
                value={input.name}
                onChange={handleChange}
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Email</Form.Label>
              <Form.Control
                type="email"
                name="email"
                placeholder="Enter email"
                value={input.email}
                onChange={handleChange}
              />
            </Form.Group>

            <Form.Group>
              <Form.Label>Password</Form.Label>
              <Form.Control
                type="password"
                name="password"
                placeholder="Enter password"
                value={input.password}
                onChange={handleChange}
              />
              <Form.Text className="text-muted">
                Minimum 8 characters.
              </Form.Text>
            </Form.Group>
          </Modal.Body>

          <Modal.Footer>
            <Button
              variant="secondary"
              onClick={() => setShowModal(false)}
              disabled={creating}
            >
              Cancel
            </Button>

            <Button
              variant="primary"
              type="submit"
              disabled={creating}
            >
              {creating ? "Creating..." : "Create User"}
            </Button>
          </Modal.Footer>
        </Form>
      </Modal>

      <ToastContainer />
    </Container>
  )
}

export default Users
