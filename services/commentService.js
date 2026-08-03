const { client } = require("../config/cassandra");
const { v4: uuidv4 } = require("uuid");

class CommentService {
    async addComment(data){

    const commentId = uuidv4();

    const createdAt = new Date();

    const updatedAt = createdAt;

    const query = `INSERT INTO comments
        (
            post_id,
            created_at,
            comment_id,
            user_id,
            comment
        )
        VALUES(?,?,?,?,?)`;
        await client.execute(query,
        [
          data.postId,
          createdAt,
          commentId,
          data.userId,
          data.comment,
        ],
        {
            prepare:true
        }
    );
    return commentId;
  }

  async getComments(postId){
    const query = `
        SELECT *
        FROM comments
        WHERE post_id = ?
    `;
    const result = await client.execute(query,
    [postId],
    {
        prepare:true
    });
    return result.rows.filter(comment=>!comment.is_deleted);
  }
  async deleteComment(postId, commentId){

    const comments =

    await this.getComments(postId);

    const comment =

    comments.find(

        item=>item.comment_id.toString()===commentId

    );

    if(!comment){

        return null;

    }

    const query = `
        DELETE FROM comments
        WHERE
            post_id = ?
            AND created_at = ?
            AND comment_id = ?
    `;

    await client.execute(
        query,
        [
            postId,
            comment.created_at,
            commentId
        ],
        {
            prepare:true
        }
    );

    return true;  
  }
}

module.exports = new CommentService();