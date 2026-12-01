
const Posts = async () => {
    const res = await fetch("https://jsonplaceholder.typicode.com/posts");
    const posts = await res.json();
    console.log(posts);

    return (
        <div>
            <h2 className="font-bold text-2xl">All posts are displaying here:</h2>
            <h3 className="text-2xl">Post length: {posts.length}</h3>
            <div className="max-w-7xl mx-auto bg-base-300 p-3">
                <ol className="">
                    {
                        posts.map(post => <li className="flex items-center justify-between" key={post.id}>{post.title}
                        <button className="btn">Details</button>
                        </li>
                        )
                    }
                </ol>
            </div>
        </div>
    );
};

export default Posts;