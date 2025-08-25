import { useState, useEffect } from 'react'

function App() {
  const [posts, setPosts] = useState([])   // state to store data
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetch(import.meta.env.VITE_API_URL + 'posts/')
      .then(response => {
        if (!response.ok) {
          throw new Error('Network response was not ok')
        }
        return response.json()
      })
      .then(data => {
        setPosts(data)     // save data to state
        setLoading(false)
      })
      .catch(error => {
        setError(error.message)
        setLoading(false)
      })
  }, [])

  if (loading) return <p>Loading...</p>
  if (error) return <p>Error: {error}</p>

  return (
    <>
      <h1>Hello Django</h1>
      <p>This is a sample React application.</p>

      <h2>Posts</h2>
      <ul>
        {posts.map(post => (
          <li key={post.id}>
            <strong>{post.title}</strong> <br />
            {post.content}
          </li>
        ))}
      </ul>
    </>
  )
}

export default App

