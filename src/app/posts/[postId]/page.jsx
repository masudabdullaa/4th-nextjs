import Link from "next/link";

const PostDetailsPage = async ({params}) => {
    const {postId} = await params;
    const res = await fetch(`https://jsonplaceholder.typicode.com/posts/${postId}`);
    const post = await res.json();
    return (
        <div>
            <h2 className='font-bold text-3xl'>Details posts are loading..</h2>
            <div className="border rounded-2xl bg-amber-100 p-5 mt-5 max-w-6xl mx-auto space-y-5">
                <h2 className='font-bold text-4xl'>{post.title}</h2>
                <p className='text-2xl'>{post.body}</p>
                <Link className="btn" href="/posts">Back</Link>
            </div>
        </div>
    );
};

export default PostDetailsPage;