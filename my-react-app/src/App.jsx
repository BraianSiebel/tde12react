import { useState } from 'react'
import Post from './components/Post';
import './App.css'



function App() {
  const posts = [
    {
      id: 1,
      title: "Dominando o Spring Boot",
      author: "Braian Siebel",
      content: "Neste post, vamos explorar como criar APIs REST eficientes usando Java e Spring.",
      comment:"comentario1"
    },
    {
      id: 2,
      title: "Configurando Ubuntu para Devs",
      author: "Linux Expert",
      content: "Dicas essenciais de terminal e performance para quem usa Ubuntu no dia a dia.",
      comment:"comentario1"

    },
    {
      id: 3,
      title: "Novidades no React",
      author: "Frontend Dev",
      content: "As novas atualizações do React facilitam muito a gestão de estados complexos.",
      comment:"comentario1"

    }
  ]



  return (
    <div>
      {posts.map((post)=> (
        <Post
          key={post.id}
          title={post.title}
          author={post.author}
          content={post.content}
          >
          <p>{post.comment}</p>
        </Post>
      ))}
      </div>
  )
}

export default App
