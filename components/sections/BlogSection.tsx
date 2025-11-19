import Image from 'next/image';

type BlogCategory = "beauty_glow" | "cosmetics" | "body_lotion";

interface BlogPost {
  id: string;
  title: string;
  category: BlogCategory;
  date: string;
  commentCount: number;
  image: string;
}

interface BlogSectionProps {
  blogs: BlogPost[];
}


const formatBlogCategory = (category: BlogCategory): string => {
  const labels: Record<BlogCategory, string> = {
    beauty_glow: "BEAUTY GLOW",
    cosmetics: "COSMETICS",
    body_lotion: "BODY LOTION"
  };
  return labels[category];
};

export function BlogSection({ blogs }: BlogSectionProps) {
  return (
    <section className="bg-white py-12 md:py-16 lg:py-20 xl:py-28">
      <div className="container mx-auto px-4">
        <div className="mb-2 text-center md:mb-3">
          <p className="text-xs font-medium uppercase tracking-wider text-gray-light md:text-sm">
            POST FROM BLOGS
          </p>
        </div>
        <h2 className="mb-8 text-center text-2xl font-medium md:mb-12 md:text-3xl lg:mb-16 lg:text-4xl">
          Our Latest News Update
        </h2>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:gap-8 lg:grid-cols-3">
          {blogs.map((blog) => (
            <div key={blog.id} className="group">
              <div className="relative h-[280px] overflow-hidden rounded-2xl sm:h-[320px] md:h-[380px] md:rounded-3xl">
                <Image
                  src={blog.image}
                  alt={blog.title}
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute bottom-4 left-4 bg-white px-3 py-2 text-[10px] font-medium uppercase tracking-wide sm:bottom-5 sm:left-5 sm:px-4 sm:py-2 md:bottom-6 md:left-6 md:px-5 md:py-2.5 md:text-xs">
                  {formatBlogCategory(blog.category)}
                </div>
              </div>
              <div className="mt-4 md:mt-6">
                <h3 className="mb-2 text-base font-medium capitalize sm:text-lg md:mb-3 md:text-xl">
                  {blog.title}
                </h3>
                <p className="text-xs font-medium uppercase tracking-wide text-dark sm:text-sm">
                  {new Date(blog.date).toLocaleDateString('en-US', { 
                    month: 'long', 
                    day: 'numeric', 
                    year: 'numeric' 
                  }).toUpperCase()} - COMMENTS: {blog.commentCount}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}