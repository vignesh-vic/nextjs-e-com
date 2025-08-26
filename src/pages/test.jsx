import React from "react";
import Link from "next/link";

const HomePage = ({ posts }) => {
  return (
    <div className="w-[95%] mx-auto text-black p-5">
      <h1 className="text-2xl font-bold">Server-Side Rendered Posts</h1>
      <ul className="mt-4 space-y-4">
        {posts.map((post) => (
          <li key={post.id} className="border p-3 rounded-md bg-gray-100">
            <Link href={`/post/${post.id}`} className="text-blue-600 font-medium">
              {post.title}
            </Link>
            <p className="text-sm text-gray-600">{post.body.substring(0, 100)}...</p>
          </li>
        ))}
      </ul>
    </div>
  );
};


export default HomePage;


// ✅ Server-Side Rendering (SSR) Function
export async function getServerSideProps() {
  const response = await fetch("https://jsonplaceholder.typicode.com/posts");
  const posts = await response.json();

  return {
    props: { posts: posts }, // Return first 10 posts
  };
}
