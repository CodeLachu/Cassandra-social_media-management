const {client} = require("../config/cassandra");
const { v4: uuidv4 } = require("uuid");

class PostService {

    async createPost(data) {

        const postId = uuidv4();

        const createdAt = new Date();

        const updatedAt = createdAt;

        const queries = [

            {
                query: `
                INSERT INTO posts
                (
                    post_id,
                    user_id,
                    content,
                    created_at
                )
                VALUES(?,?,?,?)
                `,
                params: [
                    postId,
                    data.userId,
                    data.content,
                    createdAt,
                ]
            },

            {
                query: `
                INSERT INTO user_posts
                (
                    user_id,
                    created_at,
                    post_id,
                    content
                )
                VALUES(?,?,?,?)
                `,
                params: [
                    data.userId,
                    createdAt,
                    postId,
                    data.content
                ]
            }

        ];

        await client.batch(
            queries,
            { prepare: true }
        );

        return postId;

    }

    async getPost(postId) {

    const query = `
        SELECT *
        FROM posts
        WHERE post_id = ?
    `;

    const result = await client.execute(
        query,
        [postId],
        { prepare: true }
    );

    return result.rows[0];
  }

  async updatePost(postId, data) {

    const post = await this.getPost(postId);

    if (!post) {
        return null;
    }

    const updatedAt = new Date();

    const queries = [

        {
            query: `
                UPDATE posts
                SET
                    content = ?,
                    image_url = ?,
                    updated_at = ?
                WHERE post_id = ?
            `,
            params: [
                data.content,
                data.imageUrl,
                updatedAt,
                postId
            ]
        },

        {
            query: `
                UPDATE user_posts
                SET
                    content = ?,
                    image_url = ?,
                    updated_at = ?
                WHERE
                    user_id = ?
                    AND created_at = ?
                    AND post_id = ?
            `,
            params: [
                data.content,
                data.imageUrl,
                updatedAt,
                post.user_id,
                post.created_at,
                postId
            ]
        }

    ];

    await client.batch(
        queries,
        { prepare: true }
    );

    return true;
  }

  async deletePost(postId){const post = await this.getPost(postId);
  if(!post){
    return null;
  }
  const queries=[
  {
    query:`UPDATE posts SET is_deleted=true WHERE post_id=?`,
    params:[postId]
  },
  { 
    query:`UPDATE user_posts SET is_deleted=true WHERE user_id=? AND created_at=?AND post_id=?`,
    params:[post.user_id,
    post.created_at,postId]
  }
];

await client.batch(queries,
{
  prepare:true
});
return true;
}

}

module.exports = new PostService();