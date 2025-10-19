import Link from "next/link";

export default function snippet(){
    return(
        <>
            <div className="bg-black min-h-screen flex justify-center items-center">
                <div className="w-[22%] bg-current rounded-3xl border shadow-lg border-gray-400 p-8">
                    <div className="flex flex-col gap-6">
                        <span className="text-xl text-white font-medium">后台登录</span>
                        <span className="text-lg text-gray-400 ">选择你喜欢的方式进行登录</span>
                        <div>
                            <span className="text-lg text-white block">邮箱</span>
                            <input type="text" className="h-11 w-full border border-gray-400 transition rounded-full focus:ring-gray-300 focus:ring-4 placeholder:text-gray-400 placeholder:text-lg placeholder:font-normal px-3" placeholder="请输入邮箱"></input>
                        </div>
                        <div>
                            <span className="text-lg text-white block">密码</span>
                            <input type="text" className="h-11 w-full border border-gray-400 transition rounded-full focus:ring-gray-300 focus:ring-4 placeholder:text-gray-400 placeholder:text-lg placeholder:font-normal px-3" placeholder="请输入密码"></input>
                        </div>
                        <div>
                            <button className="w-full rounded-full bg-gray-200 h-11 hover:bg-gray-300 text-xl">
                            登录
                            </button>
                        </div>
                        <div className="flex justify-center">
                            <span className="text-lg text-gray-400">还没有账号？</span>
                            <Link href="/register">
                              <span className="text-lg text-white underline">去注册</span> 
                            </Link>
                        </div>
                        <div className="flex items-center">
                            <hr className="flex-1 border-gray-300" />
                            <span className="px-4 text-gray-500 bg-white">或者</span>
                            <hr className="flex-1 border-gray-300" />
                        </div>
                        <div>
                            <button className="w-full rounded-full border border-gray-500 h-11 flex gap-4 justify-center items-center hover:bg-black">
                                <img src="github-mark-white.svg" className="w-5 h-5"></img>
                                <span className="text-white text-xl">使用 github 登录</span>
                            </button>
                        </div>
                        <div>
                            <Link href="/">
                                <button className="w-full rounded-full border border-gray-500 h-11 flex gap-4 justify-center items-center hover:bg-black">
                                <span className="text-white text-xl">回首页</span>
                                </button>
                            </Link>
                            
                        </div>
                                               
                    </div>
                </div>
            </div>
        </>
    )
}