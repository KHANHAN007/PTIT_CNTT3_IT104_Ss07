class Comment {
  constructor(
    public id: number,
    public userId: number,
    public content: string,
    public replies: Comment[] = []
  ) {}
  addReply(reply: Comment): void {
    this.replies.push(reply);
    console.log(
      `Đã thêm phản hồi với ID ${reply.id} vào bình luận với ID ${this.id}`
    );
  }
}

class Post {
  constructor(
    public id: number,
    public userId: number,
    public content: string,
    public likes: number[] = [],
    public comments: Comment[] = []
  ) {}

  addLike(userId: number): void {
    if (!this.likes.includes(userId)) {
      this.likes.push(userId);
      console.log(
        `Người dùng với ID ${userId} đã thích bài viết với ID ${this.id}`
      );
    } else {
      console.log(`Người dùng với ID ${userId} đã thích bài viết này trước đó`);
    }
  }
  addComment(comment: Comment): void {
    this.comments.push(comment);
    console.log(
      `Đã thêm bình luận với ID ${comment.id} vào bài viết với ID ${this.id}`
    );
  }
}

class User {
  constructor(
    public id: number,
    public posts: Post[] = [],
    public followers: User[] = []
  ) {}

  createPost(content: string): void {
    const newPost = new Post(this.posts.length + 1, this.id, content);
    this.posts.push(newPost);
    console.log(`Đã tạo bài viết với ID ${newPost.id}`);
  }

  public comment(
    postId: number,
    commentContent: string,
    postOwner: User
  ): void {
    const targetPost = this.posts.find((post) => post.id === postId);
    if (targetPost) {
      const newComment = new Comment(
        targetPost.comments.length + 1,
        this.id,
        commentContent
      );
      targetPost.addComment(newComment);
    } else {
      console.log(`Bài viết với ID ${postId} không tồn tại`);
    }
  }

  follow(user: User): void {
    if (!this.followers.includes(user)) {
      this.followers.push(user);
      console.log(
        `Người dùng với ID ${user.id} đã theo dõi người dùng với ID ${this.id}`
      );
    }
  }

  likePost(postId: number, postOwner: User): void {
    const targetPost = postOwner.posts.find((post) => post.id === postId);
    if (targetPost) {
      targetPost.addLike(this.id);
    } else {
      console.log(`Bài viết với ID ${postId} không tồn tại`);
    }
  }

  viewFeed(): void {
    console.log(`Bài viết của người dùng với ID ${this.id}:`);
    this.followers.forEach((user) => {
      user.posts.forEach((post) => {
        console.log(
          `Bài đăng ${post.id} của ${user.id}: ${post.content} ${post.likes.length} ${post.comments.length}`
        );
      });
    });
  }
}

const user1 = new User(1);
const user2 = new User(2);
user1.createPost("Bài viết đầu tiên của tôi");
user2.createPost("Bài viết đầu tiên của người khác");
user2.follow(user1);
user2.likePost(1, user1);
user2.comment(1, "Đúng vậy, thời tiết quá tuyệt!", user1);
user2.viewFeed();
