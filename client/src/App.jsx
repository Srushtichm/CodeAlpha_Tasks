
import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem("connectsphere_user")) || null
  );

  const [showRegister, setShowRegister] = useState(false);
  const [posts, setPosts] = useState([]);
  const [users, setUsers] = useState([]);
  const [profile, setProfile] = useState(null);
  const [caption, setCaption] = useState("");
  const [bio, setBio] = useState("");
const [profilePicture, setProfilePicture] = useState("");

  const token = localStorage.getItem("connectsphere_token");

  const handleAuth = async (e) => {
    e.preventDefault();

    const form = e.target;

    const data = {
      username: form.username?.value,
      email: form.email.value,
      password: form.password.value,
    };

    try {
      const response = await fetch(
        `http://localhost:5000/api/auth/${showRegister ? "register" : "login"}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(data),
        }
      );

      const result = await response.json();

      if (!response.ok) {
        alert(result.message || "Authentication failed");
        return;
      }

      localStorage.setItem("connectsphere_token", result.token);
      localStorage.setItem("connectsphere_user", JSON.stringify(result.user));
      setUser(result.user);
    } catch {
      alert("Cannot connect to server");
    }
  };

  const loadPosts = async () => {
    try {
      const response = await fetch("http://localhost:5000/api/posts");
      const data = await response.json();
      setPosts(Array.isArray(data) ? data : []);
    } catch {
      console.log("Could not load posts");
    }
  };
const loadUsers = async () => {
    try {
        const response = await fetch("http://localhost:5000/api/users");
        const data = await response.json();

        setUsers(data);

    } catch (error) {
        console.error("Error loading users:", error);
    }
};
const loadProfile = async () => {
  try {
    const response = await fetch(
      `http://localhost:5000/api/users/${user._id || user.id}`
    );

    const data = await response.json();

    if (response.ok) {
      setProfile(data);
    }
  } catch (error) {
    console.error("Error loading profile:", error);
  }
};

const handleFollow = async (userId) => {
  try {
    const response = await fetch(
      `http://localhost:5000/api/users/${userId}/follow`,
      {
        method: "PUT",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    const result = await response.json();

    if (!response.ok) {
      alert(result.message || "Could not follow user");
      return;
    }

    loadUsers();
    alert(result.message);

  } catch (error) {
    console.error("Follow error:", error);
  }
};

const updateProfile = async (e) => {
  e.preventDefault();

  try {
    const response = await fetch(
      "http://localhost:5000/api/users/profile/update",
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          bio,
          profilePicture,
        }),
      }
    );

    const result = await response.json();

    if (!response.ok) {
      alert(result.message || "Profile update failed");
      return;
    }

    alert("Profile updated successfully!");
    loadProfile();

  } catch (error) {
    console.error("Profile update error:", error);
  }
};

useEffect(() => {
  if (user) {
    loadPosts();
    loadUsers();
    loadProfile();
  }
}, [user]);
  const createPost = async (e) => {
    e.preventDefault();

    if (!caption.trim()) return;

    try {
      const response = await fetch("http://localhost:5000/api/posts", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ caption }),
      });

      const result = await response.json();

      if (!response.ok) {
        alert(result.message || "Could not create post");
        return;
      }

      setCaption("");
      loadPosts();
    } catch {
      alert("Could not create post");
    }
  };

const handleLike = async (postId) => {
  try {
    const response = await fetch(
      `http://localhost:5000/api/posts/${postId}/like`,
      {
        method: "PUT",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    const result = await response.json();

    if (!response.ok) {
      alert(result.message || "Could not like post");
      return;
    }

    loadPosts();
  } catch {
    alert("Could not connect to server");
  }
};

const handleComment = async (postId, commentText) => {
  if (!commentText.trim()) return;

  try {
    const response = await fetch(
      `http://localhost:5000/api/posts/${postId}/comment`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ text: commentText }),
      }
    );

    const result = await response.json();

    if (!response.ok) {
      alert(result.message || "Could not add comment");
      return;
    }

    loadPosts();
  } catch {
    alert("Could not connect to server");
  }
};

const handleDelete = async (postId) => {
  const confirmDelete = window.confirm(
    "Are you sure you want to delete this post?"
  );

  if (!confirmDelete) return;

  try {
    const response = await fetch(
      `http://localhost:5000/api/posts/${postId}`,
      {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    const result = await response.json();

    if (!response.ok) {
      alert(result.message || "Could not delete post");
      return;
    }

    loadPosts();
    alert("Post deleted successfully!");
  } catch {
    alert("Could not connect to server");
  }
};

  const logout = () => {
    localStorage.removeItem("connectsphere_token");
    localStorage.removeItem("connectsphere_user");
    setUser(null);
  };

  if (!user) {
    return (
      <div className="auth-page">
        <form className="auth-card" onSubmit={handleAuth}>
          <h1>ConnectSphere</h1>
          <p>Connect. Share. Discover.</p>

          {showRegister && (
            <input name="username" placeholder="Username" required />
          )}

          <input name="email" type="email" placeholder="Email" required />
          <input name="password" type="password" placeholder="Password" required />

          <button type="submit">
            {showRegister ? "Create Account" : "Login"}
          </button>

          <p onClick={() => setShowRegister(!showRegister)}>
            {showRegister
              ? "Already have an account? Login"
              : "New here? Create an account"}
          </p>
        </form>
      </div>
    );
  }

  return (
    <div className="dashboard">
      <nav className="navbar">
        <h2>ConnectSphere</h2>
        <div>
          <span>Welcome, {user.username}</span>
          <button onClick={logout}>Logout</button>
        </div>
      </nav>
<main className="feed">

  
          <section className="profile-section">
  <h2>My Profile</h2>

  {profile && (
    <div className="profile-card">
      {profile.profilePicture && (
  <img
    src={profile.profilePicture}
    alt="Profile"
    className="profile-picture"
  />
)}
      <h3>{profile.username}</h3>

      <p>{profile.email}</p>

      <p>{profile.bio || "Add a bio to introduce yourself!"}</p>

      <div className="profile-stats">
        <span>
          <strong>{profile.followers?.length || 0}</strong> Followers
        </span>

        <span>
          <strong>{profile.following?.length || 0}</strong> Following
        </span>
      </div>
    </div>
  )}
  <form onSubmit={updateProfile} className="edit-profile-form">
  <h3>Edit Profile</h3>

  <input
    type="text"
    placeholder="Enter your bio"
    value={bio}
    onChange={(e) => setBio(e.target.value)}
  />

  <input
    type="text"
    placeholder="Profile picture URL"
    value={profilePicture}
    onChange={(e) => setProfilePicture(e.target.value)}
  />

  <button type="submit">Save Profile</button>
</form>
</section>
          <section className="users-section">
  <h2>Discover People</h2>

  {users
    .filter((person) => person._id !== (user._id || user.id))
    .map((person) => {
      const isFollowing = person.followers?.some(
        (follower) =>
          (follower._id || follower).toString() ===
          (user._id || user.id).toString()
      );

      return (
        <div className="user-card" key={person._id}>
         {person.profilePicture && (
  <img
    src={person.profilePicture}
    alt="User Profile"
    className="profile-picture"
  />
)}
          <h3>{person.username}</h3>
          <p>{person.bio || "New to ConnectSphere"}</p>

          <p>
            {person.followers?.length || 0} Followers
          </p>

          <button onClick={() => handleFollow(person._id)}>
            {isFollowing ? "Unfollow" : "Follow"}
          </button>
        </div>
      );
    })}
</section>
<section className="create-post">
          <h2>Create a Post</h2>
          <form onSubmit={createPost}>
            <textarea
              placeholder="What's on your mind?"
              value={caption}
              onChange={(e) => setCaption(e.target.value)}
            />
            <button type="submit">Share Post</button>
          </form>
        </section>

        <section className="posts-section">
          <h2>Recent Posts</h2>
          <button onClick={loadPosts}>Refresh Posts</button>

          {posts.length === 0 ? (
            <p>No posts yet. Be the first to share something!</p>
          ) : (
            posts.map((post) => (
              <article className="post-card" key={post._id}>
                <h3>{post.user?.username || "User"}</h3>
                <p>{post.caption}</p>


<div className="post-actions">
  <button onClick={() => handleLike(post._id)}>
    {post.likes?.includes(user._id || user.id)
      ? "Unlike ❤️"
      : "Like ♡"}
  </button>

  <span>{post.likes?.length || 0} likes</span>
</div>

{post.user?._id === (user._id || user.id) && (
  <button
    className="delete-post-btn"
    onClick={() => handleDelete(post._id)}
  >
    Delete Post 🗑️
  </button>
)}


<div className="comment-section">
  <form
    onSubmit={(e) => {
      e.preventDefault();
      const text = e.currentTarget.elements.comment.value;
      handleComment(post._id, text);
      e.currentTarget.reset();
    }}
  >
    <input
      type="text"
      name="comment"
      placeholder="Write a comment..."
      required
    />
    <button type="submit">Comment</button>
  </form>

  {post.comments?.map((comment, index) => (
    <p key={comment._id || index}>
      <strong>{comment.user?.username || "User"}:</strong>{" "}
      {comment.text}
    </p>
  ))}
</div>


              </article>
            ))
          )}
        </section>
      </main>
    </div>
  );
}

export default App;
