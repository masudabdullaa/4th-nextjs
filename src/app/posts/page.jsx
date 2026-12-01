import Link from "next/link";

const PostsPage = async () => {
    const res = await fetch("https://jsonplaceholder.typicode.com/posts");
    const posts = await res.json();
    console.log(posts);
    return (
        <div className="max-w-6xl mx-auto">
            <h2 className='text-4xl'>All posts are loading: {posts.length}</h2>
            <div className="grid md:grid-cols-3 gap-5 m-2">
                {
                    posts.map(post => <div key={post.id} className="card border">
                        <div className="card-body bg-amber-100">
                            <h3 className="font-bold text-4xl">{post.id}</h3>
                            <h2 className="card-title">{post.title}</h2>
                            <p>{post.body}</p>
                                <Link className="btn" href={`/posts/${post.id}`}><button>View Details</button></Link>
                        </div>
                    </div>)
                }
            </div>
        </div>
    );
};

export default PostsPage;