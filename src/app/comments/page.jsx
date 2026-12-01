
import Link from "next/link";

const CommentsPage = async () => {
    const res = await fetch("https://jsonplaceholder.typicode.com/comments", {
    cache: "force-cache"
});
    const comments = await res.json();
    // console.log(comments);

    return (
        <div>
            <h2 className='text-2xl'>Comments page is loading</h2>
            <div >

            <ol className="max-w-[1140px] mx-auto space-y-2">
                {
                    comments.map(comment => 
                        <div className="flex items-center justify-between border rounded-xl p-2" key={comment.id}>
                        <li>{comment.name}</li>
                        <Link href={`/comments/${comment.id}`} className="btn">Show details</Link>
                        </div>
                    )
                }
            </ol>
                </div>
        </div>
    );
};

export default CommentsPage;