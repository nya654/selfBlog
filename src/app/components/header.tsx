'use client';

import Link from "next/link";
import { usePathname } from "next/navigation";
import { UserCog } from 'lucide-react';

export default function Header() {

  const pathname = usePathname();
  console.log(pathname)

  return (
    <>
      <div className="w-full bg-black h-20 fixed top-0 left-0 right-0 z-50 shadow-sm grid grid-cols-12 border-2">
        <div className="col-start-2 flex items-center space-x-4">
          <Link href="/">
            <button className="btn text-white text-xl flex items-center font-bold py-2 px-2 rounded">
              654ya
            </button>
          </Link>
        </div>
        <div className="col-start-9 col-end-12 flex flex-row items-center  space-x-4 md:space-x-8"> {/* 使用 flex 水平排列，space-x-4 添加按钮间距 */}
          
          <Link href="/">
            <button className={`btn text-xl py-2 px-2 rounded transition hover:font-semibold hover:text-white ${pathname === '/' ? 'text-white font-semibold' : 'text-gray-400'} `}>
              首页
            </button>
          </Link>
          
          <Link href="/blog">
            <button className={`btn text-xl py-2 px-2 rounded transition hover:font-semibold hover:text-white ${pathname === '/blog' ? 'text-white font-semibold' : 'text-gray-400'} `}>
              博客
            </button>
          </Link>
          
          <Link href="/snippet">
            <button className={`btn text-xl py-2 px-2 rounded transition hover:font-semibold hover:text-white ${pathname === '/snippet' ? 'text-white font-semibold' : 'text-gray-400'} `}>
              片段
            </button>
          </Link>
          
          <Link href="/about">
            <button className={`btn text-xl py-2 px-2 rounded transition hover:font-semibold hover:text-white ${pathname === '/about' ? 'text-white font-semibold' : 'text-gray-400'} `}>
              关于
            </button>
          </Link>
          
        </div>
        
        <div className="col-start-12 col-end-12 flex items-center space-x-4">
          <Link href="https://github.com/nya654" className="btn text-black text-xl font-bold py-2 px-2 rounded">
            <img src="/github-mark-white.svg" alt="Window" className="w-7 h-7 mr-2" />
          </Link>
          <Link href="/login">
            <UserCog color="white" />
          </Link>
        </div>
      </div>
    </>
  );
}
