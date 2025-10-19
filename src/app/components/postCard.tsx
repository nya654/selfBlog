interface PostProps {
  tags: {id: number, tag: string}[];
  title: string;
  subtitle: string;
  Date: Date
}

const PostCard = ({ tags, title, subtitle,Date}: PostProps) => {

  return (
    <>
        <button className="w-full max-w-180 h-50 text-left flex flex-col justify-start items-start p-4 hover:bg-current btn rounded flex-nowrap">
          <div className="mb-2 flex flex-wrap">
            {tags.map((item) => (
            <span className="text-white ml-5" key={item.id}>#{item.tag}</span>
          ))}
          </div>
          <div className="mt-4 max-w-full">
            <span className="text-white text-2xl ml-5 block truncate">{title}</span>
          </div>
          <div className="mt-4 max-w-full">
            <span className="text-gray-500 text-xl ml-5 block truncate">{subtitle}</span>
          </div>
          <div className="mt-4 max-w-full">
            <span className="text-gray-500 ml-5 block truncate">
              {Date.toLocaleDateString('zh-CN', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric'
              })}</span>
          </div>
        </button>
    </>
  );
}

export default PostCard;