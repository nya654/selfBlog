import Image from "next/image";
import Header from "./components/header";
import Link from "next/link";


export default function Home() {
  return (
    <>
      <Header></Header>
      <div className="min-h-screen pt-20 flex items-center space-x-4 bg-black">
        <div className="ml-[20%]">
          <span className="block animate-fade-in-up text-5xl opacity-0 text-white" style={{ animationDelay: '0.2s' }}>你好，我是</span>
          <br></br>
          <span className="block animate-fade-in-up text-9xl opacity-0 text-blue-500" style={{ animationDelay: '0.4s' }}>654ya</span>
          <br></br>
          <span className="block mt-4">
            <span className="animate-fade-in text-6xl text-white opacity-0" style={{ animationDelay: '0.5s' }}>一</span>
            <span className="animate-fade-in text-6xl text-white opacity-0" style={{ animationDelay: '0.6s' }}>名</span>
            <span className="animate-fade-in text-6xl text-white opacity-0" style={{ animationDelay: '0.7s' }}>全</span>
            <span className="animate-fade-in text-6xl text-white opacity-0" style={{ animationDelay: '0.8s' }}>栈</span>
            <span className="animate-fade-in text-6xl text-white opacity-0" style={{ animationDelay: '0.9s' }}>开</span>
            <span className="animate-fade-in text-6xl text-white opacity-0" style={{ animationDelay: '1s' }}>发</span>
            <span className="animate-fade-in text-6xl text-white opacity-0" style={{ animationDelay: '1.1s' }}>工</span>
            <span className="animate-fade-in text-6xl text-white opacity-0" style={{ animationDelay: '1.2s' }}>程</span>
            <span className="animate-fade-in text-6xl text-white opacity-0" style={{ animationDelay: '1.3s' }}>师</span>
            <span className="animate-fade-in text-6xl text-white opacity-0" style={{ animationDelay: '1.4s' }}>  。</span>
          </span>
          <br></br>
          <span style={{ animationDelay: '1.6s' }} className="flex items-center flex-nowrap block opacity-0 animate-fade-in-up">
              <span className="text-6xl text-white">喜欢</span>
              <img src="/react.png" className="animate-fade-in w-10 h-10 opacity-0"></img>
              <span className="text-6xl text-blue-500">React</span>
              <span className="text-6xl text-white">、</span>
              <img src="/icons8-python.svg" className="animate-fade-in w-10 h-10 opacity-0"></img>
              <span className="text-6xl text-blue-700 ">Python</span>
              <span className="text-6xl text-white ">和</span>
              <img src="/icons8-java.svg" className="animate-fade-in w-10 h-10 opacity-0"></img>
              <span className="text-6xl text-yellow-500 ">Java</span>
              <span className="text-6xl text-white ml-12">\owo/ ~</span>
          </span>
          <span className="animate-fade-in-up text-2xl text-gray-500 mt-2 opacity-0 mt-2 block" style={{ animationDelay: '1.8s' }}>我在这个网站记录我的成长，努力成为一个更好的程序员！</span>
          <div className="animate-fade-in-up flex mt-7 gap-4 opacity-0" style={{ animationDelay: '2.0s' }}>
            <Link href="/blog">
             <button className="border-gray-700 border-1 text-white rounded-3xl px-4 py-2">我的博客</button>
            </Link>
            <Link href="about">
              <button className="border-gray-700 border-2 text-white rounded-3xl px-4 py-2">关于我</button>
            </Link>
            
          </div>
          <div className="flex mt-4 animate-fade-in-up opacity-0" style={{ animationDelay: '2.2s' }}>
            <Link href="https://github.com/nya654" className="btn bg-black hover:bg-gray-800 text-black text-xl font-bold py-2 px-2 rounded">
            <img src="/github-mark-white.svg" alt="Window" className="w-7 h-7 mr-2" />
            </Link>
            <Link href="https://space.bilibili.com/214711322?spm_id_from=333.1007.0.0" className="btn bg-black hover:bg-gray-800 text-black text-xl font-bold py-2 px-2 rounded" >
              <img src="/bilibili-color-pink.svg" alt="Window" className="w-7 h-7 mr-2" />
            </Link>
          </div>
        </div>
      </div>
    </>
    
  );
}
