
const CommentDetailsPage = async ({params}) => {
    const {commentId} = await params;
    const res = await fetch(`https://jsonplaceholder.typicode.com/comments/${commentId}`);
    const comment = await res.json();

    console.log(comment);
    
    return (
        <div>
            <h2>Details comments are displaying here</h2>

            <div>
                <h2 className="font-bold">{comment.name}</h2>
                <p><span className="font-bold">Email: </span>{comment.email}</p>
                <p><span className="font-bold">Comment: </span>{comment.body}</p>
            </div>
        </div>
    );
};

export default CommentDetailsPage;