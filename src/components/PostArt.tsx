import { useVersion } from '../util/version'
import type { Post } from '../util/posts'

export default function PostArt({ post }: { post: Post }) {
  const version = useVersion()

  if (version === 'v1') {
    return (
      <div className="grid h-full w-full place-items-center bg-gradient-to-br from-stone-100 to-stone-200 text-5xl">
        {post.emoji}
      </div>
    )
  }

  return (
    <img
      src={post.image}
      alt={post.title}
      loading="lazy"
      className="h-full w-full object-cover"
    />
  )
}