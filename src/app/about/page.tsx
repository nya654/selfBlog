import Link from "next/link";
import Header from "../components/header";
import Footer from "../components/footer";

export default function about(){
    return(
        <>
            <Header></Header>

            <div className="min-h-screen bg-black pt-20">
                <div className="ml-[25%] pt-20">
                    <div>
                    <Link href="/">
                        <span className="text-gray-400">首页</span>
                    </Link>
                    <span className="text-w text-gray-400 ml-5">&gt;</span>
                    <span className="text-w text-white ml-5">关于</span>
                    </div>
                    
                    <div className="mt-10">
                        <span className="text-5xl text-white block font-black">关于</span>
                        <hr className="my-4 border-t border-gray-600 w-2/3" />
                        <br></br>
                        <span className="mt-5 text-4xl text-white block font-black">我是谁?</span>
                        <hr className="my-4 border-t border-gray-600 w-2/3" />
                        <br></br>
                        <span className="mt-3 text-gray-300 text-2xl block">我是654 一名就读于广东第二师范学院的大二学生，喜欢写代码和打游戏~</span>
                        <br></br>
                        <span className="mt-3 text-white text-3xl block mt-4 font-extrabold">我的技能</span>
                        <hr className="my-4 border-t border-gray-600 w-2/3" />
                        <br></br>
                        <span className="mt-3 text-white text-4xl block mt-4 font-extrabold">
                            前端
                        </span>
                        <ul className="list-disc ml-5 mt-10 space-y-4">
                            <li className="text-gray-300 text-2xl font-semibold">
                                <span className="flex items-center gap-2">
                                    <img src="/HTML.svg" className="w-6 h-6"/>
                                    <span>HTML + </span>
                                    <img src="/CSS.svg" className="w-6 h-6"/>
                                    <span>CSS + </span>
                                    <img src="/JavaScript.svg" className="w-6 h-6"/>
                                        JavaScript 掌握
                                </span>
                                
                            </li>
                            <li className="text-gray-300 text-2xl font-semibold">
                                <span className="flex items-center gap-2">
                                    <img src="/Vue.svg" className="w-6 h-6"/>
                                    <span>Vue +</span>
                                    <img src="/react.png" className="w-6 h-6"/>
                                    React 掌握
                                </span>
                                
                            </li>
                            <li className="text-gray-300 text-2xl font-semibold">
                                <span className="flex items-center gap-2">
                                   <img src="/TailwindCSS.svg" className="w-6 h-6"/> TailwindCSS 掌握
                                </span>
                            </li>
                            <li className="text-gray-300 text-2xl font-semibold">
                                <span className="flex items-center gap-2">
                                    <img src="/TypeScript.svg" className="w-6 h-6"/>TypeScript 使用过 会基本语法
                                </span>
                            </li>
                        
                        </ul>
                        <span className="mt-3 text-white text-4xl block mt-10 font-extrabold">
                            后端
                        </span>
                        <ul className="list-disc ml-5 mt-3 space-y-4 mt-10">
                            <li className="text-gray-300 text-2xl font-semibold">
                                <span className="flex items-center gap-2">
                                    <img src="/Spring Boot.svg" className="w-6 h-6"/>SpringBoot + SSM 熟练使用
                                </span>
                                
                            </li>
                            <li className="text-gray-300 text-2xl font-semibold">
                                <span className="flex items-center gap-2">
                                    <img src="/FastApi.svg" className="w-6 h-6"/>FastApi + 
                                    <img src="/Django.svg" className="w-6 h-6"/>Django 很久以前用过 现在估计忘了（
                                </span>
                                
                            </li>
                            <li className="text-gray-300 text-2xl font-semibold">
                                <span className="flex items-center gap-2">
                                    使用过
                                    <img src="/Nuxt.svg" className="w-6 h-6"/>Nuxt.js +
                                    <img src="/Prisma.svg" className="w-6 h-6"/>Prisma +
                                    <img src="/MySQL.svg" className="w-6 h-6"/>MySQL搞全栈开发
                                </span>
                                
                            </li>
                        </ul>
                        <span className="mt-3 text-white text-4xl block mt-10 font-extrabold">
                            其他
                        </span>
                        <ul className="list-disc ml-5 mt-10 space-y-4">
                            <li className="text-gray-300 text-2xl font-semibold">
                                
                                <span className="flex items-center gap-2">
                                    会使用
                                    <img src="/PyTorch.svg" className="w-6 h-6"/>PyTorch进行视觉AI的训练
                                </span>
                                
                            </li>
                            <li className="text-gray-300 text-2xl font-semibold">
                                <span className="flex items-center gap-2">
                                    会使用
                                    <img src="/Docker.svg" className="w-6 h-6"/>Docker 会编写简单的Dockerfile
                                </span>
                            </li>
                            <li className="text-gray-300 text-2xl font-semibold">
                                <span className="flex items-center gap-2">
                                    会使用
                                    <img src="/Ubuntu.svg" className="w-6 h-6"/>Ubuntu 
                                    <img src="/CentOS.svg" className="w-6 h-6"/>CentOS等linux系统
                                </span>
                            </li>
                            <li className="text-gray-300 text-2xl font-semibold">会写解一些算法题 能做LeetCode难度1600分左右的题目</li>
                        </ul>
                        
                        <div className="text-3xl text-white block font-black mt-10">
                            联系我~
                        </div>
                        <hr className="my-4 border-t border-gray-600 w-2/3" />
                        <span className="text-gray-300 text-2xl font-semibold">你可以通过下面任意一种方式来联系我~</span>
                        <div className="flex items-center gap-6 mt-12 ml-12">
                            <button className="border-1 rounded-full border-gray-500 px-3 py-3">
                                <img src="/github-mark-white.svg" className="w-5 h-5"/>
                            </button>
                            <button className="border-1 rounded-full border-gray-500 px-3 py-3">
                                <img src="/bilibili-color-pink.svg" className="w-5 h-5"/>
                            </button>
                        </div>
                    </div> 
                    
                </div>
                <div className="mt-20">
                    <Footer></Footer>
                </div>
                
            </div>
        </>
    )
}