"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Comment {
    id;
    userId;
    content;
    replies;
    constructor(id, userId, content, replies = []) {
        this.id = id;
        this.userId = userId;
        this.content = content;
        this.replies = replies;
    }
    addReply(reply) {
        this.replies.push(reply);
        console.log(`Đã thêm phản hồi với ID ${reply.id} vào bình luận với ID ${this.id}`);
    }
}
class Post {
    id;
    userId;
    content;
    likes;
    comments;
    constructor(id, userId, content, likes = [], comments = []) {
        this.id = id;
        this.userId = userId;
        this.content = content;
        this.likes = likes;
        this.comments = comments;
    }
    addLike(userId) {
        if (!this.likes.includes(userId)) {
            this.likes.push(userId);
            console.log(`Người dùng với ID ${userId} đã thích bài viết với ID ${this.id}`);
        }
        else {
            console.log(`Người dùng với ID ${userId} đã thích bài viết này trước đó`);
        }
    }
    addComment(comment) {
        this.comments.push(comment);
        console.log(`Đã thêm bình luận với ID ${comment.id} vào bài viết với ID ${this.id}`);
    }
}
class User {
    id;
    posts;
    followers;
    constructor(id, posts = [], followers = []) {
        this.id = id;
        this.posts = posts;
        this.followers = followers;
    }
    createPost(content) {
        const newPost = new Post(this.posts.length + 1, this.id, content);
        this.posts.push(newPost);
        console.log(`Đã tạo bài viết với ID ${newPost.id}`);
    }
    comment(postId, commentContent, postOwner) {
        const targetPost = this.posts.find((post) => post.id === postId);
        if (targetPost) {
            const newComment = new Comment(targetPost.comments.length + 1, this.id, commentContent);
            targetPost.addComment(newComment);
        }
        else {
            console.log(`Bài viết với ID ${postId} không tồn tại`);
        }
    }
    follow(user) {
        if (!this.followers.includes(user)) {
            this.followers.push(user);
            console.log(`Người dùng với ID ${user.id} đã theo dõi người dùng với ID ${this.id}`);
        }
    }
    likePost(postId, postOwner) {
        const targetPost = postOwner.posts.find((post) => post.id === postId);
        if (targetPost) {
            targetPost.addLike(this.id);
        }
        else {
            console.log(`Bài viết với ID ${postId} không tồn tại`);
        }
    }
    viewFeed() {
        console.log(`Bài viết của người dùng với ID ${this.id}:`);
        this.followers.forEach((user) => {
            user.posts.forEach((post) => {
                console.log(`Bài đăng ${post.id} của ${user.id}: ${post.content} ${post.likes.length} ${post.comments.length}`);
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
//# sourceMappingURL=index.js.map