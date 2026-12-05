
import BlogCard from './BlogCard';

import {
  BlogGrid
} from '../styles/Components';

export default function BlogList({
  blogs = [],
  onDelete
}) {
  return (
    <BlogGrid>
      {blogs.map(blog => (
        <BlogCard
          key={blog.id}
          blog={blog}
          onDelete={onDelete}
        />
      ))}
    </BlogGrid>
  );
}
