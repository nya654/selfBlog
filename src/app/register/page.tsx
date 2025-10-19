import Link from "next/link";

export default function snippet(){
    return(
        <>
            <div className="bg-black min-h-screen flex justify-center items-center">
                <div className="w-[22%] bg-current rounded-3xl border shadow-lg border-gray-400 p-8">
                    <div className="flex flex-col gap-6">
                        <span className="text-xl text-white font-medium">注册</span>
                        <div>
                            <span className="text-lg text-white block">用户名</span>
                            <input type="text" className="h-11 w-full border border-gray-400 transition rounded-full focus:ring-gray-300 focus:ring-4 placeholder:text-gray-400 placeholder:text-lg placeholder:font-normal px-3" placeholder="请输入用户名"></input>
                        </div>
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
                                注册
                            </button>
                        </div>
                        <div className="flex justify-center">
                            <span className="text-lg text-gray-400">已经有账户了？</span>
                            <Link href="/login">
                              <span className="text-lg text-white underline">去登录</span> 
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}