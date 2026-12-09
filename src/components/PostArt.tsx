import { useVersion } from '../util/version'
import type { Post } from '../util/posts'

export default function PostArt({ post }: { post: Post }) {
  const version = useVersion()

  if (version === 'v1') {
    return (
      <div className="relative grid h-full w-full place-items-center overflow-hidden bg-gradient-to-br from-stone-100 via-amber-50 to-stone-200">
        <span
          aria-hidden="true"
          className="absolute -left-10 -top-10 h-40 w-40 rounded-full bg-amber-200/50"
        />
        <span
          aria-hidden="true"
          className="absolute -bottom-14 -right-10 h-52 w-52 rounded-full bg-stone-300/40"
        />
        <span
          aria-hidden="true"
          className="absolute left-1/2 top-1/2 h-28 w-28 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/50 blur-2xl"
        />
        <span className="relative text-6xl drop-shadow-sm sm:text-7xl">
          {post.emoji}
        </span>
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
