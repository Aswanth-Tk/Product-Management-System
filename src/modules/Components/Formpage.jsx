
import { useState } from 'react'
import { Button, Form } from 'react-bootstrap'
import { useNavigate } from 'react-router-dom'
import { ToastContainer, toast } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import { createProduct } from '../api/products/CreateProductsApi'

const Formpage = () => {
  const navigate = useNavigate()

  const [input, setinput] = useState({
    name: "",
    category: "",
    price: "",
    description: ""
  })

  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()

    // 1. Validate all required fields
    for (const [key, value] of Object.entries(input)) {
      if (!value.trim()) {
        toast.error('Please fill all required fields')
        return
      }
    }

    // 2. Convert price from string to number
    const productData = {
      ...input,
      price: Number(input.price)
    }

    if (!Number.isFinite(productData.price)) {
      toast.error('Please enter a valid price')
      return
    }

    // 3. Call create product API
    try {
      setLoading(true)

      const response = await createProduct(productData)

      console.log('Create API response:', response)

      if (response.statusCode === 201) {
        toast.success('Product created successfully')

        setTimeout(() => {
          navigate('/products')
        }, 1500)
      }

    } catch (error) {
      console.error('Product creation error:', error)
      toast.error(error.message || 'Failed to create product')
    } finally {
      setLoading(false)
    }
  }

  const handleChange = (event) => {
    setinput({
      ...input,
      [event.target.name]: event.target.value
    })
  }

  return (
    <div className='formpage'>
      <div className='p-5'>
        <Form className='form' onSubmit={handleSubmit}>

          <h3 className='formhead'>Enter product details</h3>

          <Form.Group className="mb-3">
            <Form.Label>
              Product <span style={{ color: 'red' }}>*</span>
            </Form.Label>
            <Form.Control
              className='formplaceholder'
              type="text"
              onChange={handleChange}
              name="name"
              value={input.name}
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>
              Category <span style={{ color: 'red' }}>*</span>
            </Form.Label>
            <Form.Control
              className='formplaceholder'
              type="text"
              onChange={handleChange}
              name="category"
              value={input.category}
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>
              Price <span style={{ color: 'red' }}>*</span>
            </Form.Label>
            <Form.Control
              className='formplaceholder'
              type="number"
              onChange={handleChange}
              name="price"
              value={input.price}
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>
              Description <span style={{ color: 'red' }}>*</span>
            </Form.Label>
            <Form.Control
              as="textarea"
              rows={3}
              className="formplaceholder"
              onChange={handleChange}
              name="description"
              value={input.description}
            />
          </Form.Group>

          <div className='text-center'>
            <Button
              className='formbutton'
              type="submit"
              disabled={loading}
            >
              {loading ? 'Creating...' : 'Submit'}
            </Button>
          </div>

        </Form>
      </div>

      <ToastContainer />
    </div>
  )
}

export default Formpage
