import { getSortedPostsData } from '../lib/posts'

export async function getStaticProps() {
  const allPostsData = await getSortedPostsData()

  return {
    props: {
      posts: allPostsData
    }
  }
}

export default function PostsPage({ posts }) {
  return (
    <div>
      <h1>Posts</h1>

      {posts.map(post => (
        <div key={post.id}>
          <h3>{post.title}</h3>
          <p>{post.body}</p>
        </div>
      ))}
    </div>
  )
}